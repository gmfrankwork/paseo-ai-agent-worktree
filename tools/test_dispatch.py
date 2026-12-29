"""从仓库根运行 python3 -B tools/test_dispatch.py，不写入计划。"""
import json
from pathlib import Path
import unittest

from dispatch import schedule
from board import summarize


class DispatchTest(unittest.TestCase):
    def setUp(self):
        self.plan = json.loads(Path(__file__).with_name('plan.json').read_text(encoding='utf-8'))
        self.a, self.b, self.c, self.g = self.plan['tasks']

    def test_start(self):
        result = schedule(self.plan, 2)
        self.assertEqual(result['selected'], ['A', 'B'])
        self.assertEqual(result['waiting_for'], {'G': ['A', 'B', 'C']})

    def test_priority_and_capacity(self):
        self.a['priority'] = 2
        self.b['status'] = 'running'
        self.assertEqual(schedule(self.plan, 2)['selected'], ['C'])
        self.assertEqual(schedule(self.plan, 1)['selected'], [])

    def test_review_does_not_release(self):
        self.a['status'] = self.b['status'] = 'done'
        self.c['status'] = 'review'
        self.assertEqual(schedule(self.plan, 2)['waiting_for'], {'G': ['C']})
        self.c['status'] = 'done'
        self.assertEqual(schedule(self.plan, 2)['selected'], ['G'])

    def test_cycle(self):
        self.a['depends'] = ['G']
        self.assertRaisesRegex(ValueError, '循环', schedule, self.plan, 2)

    def test_unknown_dependency(self):
        self.b['depends'] = ['missing']
        self.assertRaisesRegex(ValueError, '未知依赖', schedule, self.plan, 2)

    def test_duplicate_file(self):
        self.b['files'].append(self.a['files'][0].upper())
        self.assertRaisesRegex(ValueError, '重复文件', schedule, self.plan, 2)

    def test_file_boundaries(self):
        for a, b in [('a', 'a/b'), ('a/b', 'a'), ('café.md', 'cafe\u0301.md'),
                     ('.Git/config', 'b'), ('a\x00', 'b')]:
            with self.subTest(a=a, b=b):
                self.a['files'], self.b['files'] = [a], [b]
                self.assertRaises(ValueError, schedule, self.plan, 2)

    def test_repository_scoped_numbers(self):
        items = [dict(number=1, state='open', title='demo',
                      repository_url='https://api.github.com/repos/owner/' + repo)
                 for repo in ('one', 'two')]
        self.assertIn('owner/two#1', summarize(items))
        self.assertRaises(ValueError, summarize, items + items)

    def test_duplicate_id(self):
        self.b['id'] = 'A'
        self.assertRaisesRegex(ValueError, '重复 id', schedule, self.plan, 2)

    def test_premature_start(self):
        self.g['status'] = 'running'
        self.assertRaisesRegex(ValueError, '未完成', schedule, self.plan, 2)

    def test_invalid_capacity(self):
        self.assertRaises(ValueError, schedule, self.plan, 0)
        self.a['status'] = self.b['status'] = 'running'
        self.assertRaisesRegex(ValueError, '超过', schedule, self.plan, 1)


if __name__ == '__main__':
    unittest.main()
