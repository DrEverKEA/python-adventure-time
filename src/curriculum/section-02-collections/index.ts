import type { Section } from "../schema";

export const section02Collections: Section = {
  id: "section-02-collections",
  order: 2,
  title: "Collections & Sliding Window",
  subtitle: "Dictionaries, sets, and O(n) window techniques",
  lessons: [
    {
      id: "lesson-04-dictionaries",
      title: "Dictionaries & Frequency Maps",
      description: "Use hash maps for O(1) lookups and counting frequencies.",
      xpReward: 40,
      exercises: [
        {
          id: "ex-04-quiz",
          type: "quiz",
          prompt:
            "What is the average time complexity of looking up a key in a Python `dict`?",
          options: [
            "O(1) — constant time",
            "O(log n) — logarithmic",
            "O(n) — linear time",
          ],
          correctIndex: 0,
          explanation:
            "Python dictionaries use hash tables under the hood, giving O(1) average-case lookups.",
        },
        {
          id: "ex-04-code",
          type: "code",
          prompt:
            "Implement `count_chars(text)` to return a dictionary mapping each character in `text` to its frequency.",
          starterCode: `def count_chars(text):
    counts = {}
    # Count each character in text
    return counts
`,
          solutionCode: `def count_chars(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    return counts
`,
          testCode: `assert count_chars("aab") == {"a": 2, "b": 1}
assert count_chars("") == {}
assert count_chars("python") == {"p": 1, "y": 1, "t": 1, "h": 1, "o": 1, "n": 1}`,
          hints: [
            "Loop over each character with `for ch in text:`",
            "Use `counts[ch] = counts.get(ch, 0) + 1` to safely increment.",
          ],
        },
      ],
    },
    {
      id: "lesson-05-sets",
      title: "Sets & Deduplication",
      description: "Track seen values and detect duplicates in linear time.",
      xpReward: 40,
      exercises: [
        {
          id: "ex-05-quiz",
          type: "quiz",
          prompt: "What does `len(set([1, 2, 2, 3, 3, 3]))` evaluate to?",
          options: ["6", "3", "2"],
          correctIndex: 1,
          explanation:
            "A `set` automatically removes duplicate values, leaving `{1, 2, 3}` which has length 3.",
        },
        {
          id: "ex-05-code",
          type: "code",
          prompt:
            "Implement `has_duplicate(nums)` to return `True` if any number appears more than once, or `False` otherwise.",
          starterCode: `def has_duplicate(nums):
    seen = set()
    # Return True if a number is already in seen
`,
          solutionCode: `def has_duplicate(nums):
    seen = set()
    for n in nums:
        if n in seen:
            return True
        seen.add(n)
    return False
`,
          testCode: `assert has_duplicate([1, 2, 3, 1]) is True
assert has_duplicate([1, 2, 3, 4]) is False
assert has_duplicate([]) is False`,
          hints: [
            "For each `n` in `nums`, check `if n in seen: return True`, otherwise `seen.add(n)`.",
            "Don't forget to `return False` after the loop finishes.",
          ],
        },
      ],
    },
    {
      id: "lesson-06-sliding-window",
      title: "Sliding Window",
      description: "Find maximum subarray sums in O(n) time without nested loops.",
      xpReward: 60,
      exercises: [
        {
          id: "ex-06-visualizer",
          type: "visualizer",
          prompt:
            "Watch how a fixed Sliding Window (`k = 3`) finds the maximum subarray sum in O(n) time.",
          codeLines: [
            "window = sum(nums[:k])",
            "best = window",
            "for r in range(k, len(nums)):",
            "    window += nums[r] - nums[r - k]",
            "    best = max(best, window)",
            "return best",
          ],
          steps: [
            {
              array: [2, 1, 5, 1, 3],
              activeLine: 1,
              pointers: { l: 0, r: 2 },
              highlightedIndices: [0, 1, 2],
              explanation: "Start with the first window of size 3: `2 + 1 + 5 = 8`.",
            },
            {
              array: [2, 1, 5, 1, 3],
              activeLine: 4,
              pointers: { l: 1, r: 3 },
              highlightedIndices: [1, 2, 3],
              explanation:
                "Slide right: add `nums[3]` (1) and drop `nums[0]` (2). Window sum = 7; `best` stays 8.",
            },
            {
              array: [2, 1, 5, 1, 3],
              activeLine: 5,
              pointers: { l: 2, r: 4 },
              highlightedIndices: [2, 3, 4],
              explanation:
                "Slide right again: add `nums[4]` (3) and drop `nums[1]` (1). Window sum = 9; new `best` = 9!",
            },
          ],
        },
        {
          id: "ex-06-code",
          type: "code",
          prompt:
            "Implement `max_subarray_sum(nums, k)` to return the maximum sum of any contiguous subarray of length `k`.",
          starterCode: `def max_subarray_sum(nums, k):
    window = sum(nums[:k])
    best = window
    # Slide the window from index k to len(nums) - 1
    return best
`,
          solutionCode: `def max_subarray_sum(nums, k):
    window = sum(nums[:k])
    best = window
    for r in range(k, len(nums)):
        window += nums[r] - nums[r - k]
        best = max(best, window)
    return best
`,
          testCode: `assert max_subarray_sum([2, 1, 5, 1, 3], 3) == 9
assert max_subarray_sum([1, 1, 1, 1], 2) == 2
assert max_subarray_sum([4, 2, 1, 7, 8, 1, 2, 8, 1, 0], 3) == 16`,
          hints: [
            "Loop with `for r in range(k, len(nums)):`",
            "Update `window += nums[r] - nums[r - k]` and `best = max(best, window)`.",
          ],
        },
      ],
    },
  ],
};