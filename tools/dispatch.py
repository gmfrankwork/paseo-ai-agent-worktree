"""只读排程建议：输入人工核对的任务快照，绝不执行任务。"""
import argparse
import json
import unicodedata
from pathlib import Path

STATES = ('todo', 'running', 'review', 'done')


def valid_text(s):
    return isinstance(s, str) and bool(s) and s == s.strip()


def schedule(data, slots):
    if type(slots) is not int or slots < 1:
        raise ValueError('slots 必须为正整数')
    tasks = data.get('tasks') if isinstance(data, dict) else None
    if not isinstance(tasks, list) or not tasks:
        raise ValueError('tasks 需要非空数组')
    by_id, files = {}, {}
    for t in tasks:
        if not isinstance(t, dict) or not valid_text(t.get('id')):
            raise ValueError('每项必须有非空字符串 id')
        key = t['id']
        if key in by_id:
            raise ValueError(f'重复 id: {key}')
        by_id[key] = t
        if not valid_text(t.get('owner')) or t.get('status') not in STATES:
            raise ValueError(f'{key}: owner 或 status 无效')
        if type(t.get('priority')) is not int or t['priority'] not in (1, 2):
            raise ValueError(f'{key}: priority 只能为数字 1 或 2')
        for field in ('depends', 'files'):
            values = t.get(field)
            if not isinstance(values, list) or not all(map(valid_text, values)) or len(values) != len(set(values)):
                raise ValueError(f'{key}: {field} 需要不重复的字符串数组')
        for name in t['files']:
            if '\\' in name or ':' in name or any(p in ('', '.', '..') for p in name.split('/')):
                raise ValueError(f'{key}: 使用 / 分隔的仓库相对文件名: {name}')
            normalized = unicodedata.normalize('NFC', name.casefold())
            if not name.isprintable() or '.git' in normalized.split('/'):
                raise ValueError(f'{key}: 非法路径或 Git 元数据')
            for other, task in files.items():
                if (normalized == other or normalized.startswith(other + '/')
                        or other.startswith(normalized + '/')):
                    raise ValueError(f'重复文件或目录冲突: {name} ({task}, {key})')
            files[normalized] = key

    pending = {i: set(t['depends']) for i, t in by_id.items()}
    for i, deps in pending.items():
        unknown = deps.difference(by_id)
        if unknown:
            raise ValueError(f'{i}: 未知依赖 {sorted(unknown)}')
    # 每轮去掉无前置条件的节点。若一个都去不掉，剩余图中必有环。
    while pending:
        free = {i for i, deps in pending.items() if not deps}
        if not free:
            raise ValueError(f'循环依赖，无法排序: {sorted(pending)}')
        pending = {i: deps - free for i, deps in pending.items() if i not in free}

    result = {s: [] for s in ('ready', 'blocked', 'running', 'review', 'done')}
    waiting = {}
    for t in sorted(tasks, key=lambda row: (row['priority'], row['id'])):
        key, state = t['id'], t['status']
        missing = sorted(d for d in t['depends'] if by_id[d]['status'] != 'done')
        if state == 'todo':
            state = 'blocked' if missing else 'ready'
        elif missing:
            raise ValueError(f'{key}: {state} 与未完成的前置任务 {missing} 矛盾')
        if missing:
            waiting[key] = missing
        result[state].append(key)
    if len(result['running']) > slots:
        raise ValueError('运行中任务已经超过并发上限，先人工核查')
    result['waiting_for'] = waiting
    result['selected'] = result['ready'][:slots - len(result['running'])]
    return result


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('plan', type=Path)
    cli.add_argument('--slots', type=int, default=2)
    args = cli.parse_args()
    try:
        plan = json.loads(args.plan.read_text(encoding='utf-8'))
        print(json.dumps(schedule(plan, args.slots), ensure_ascii=False, indent=2))
    except (ValueError, OSError) as exc:
        cli.error(str(exc))
