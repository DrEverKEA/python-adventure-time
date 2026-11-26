import type { Section } from "@/curriculum/schema";

export const section01Foundations: Section = {
  id: "section-01-foundations",
  order: 1,
  title: "Python Foundations",
  subtitle: "Variables, loops, and your first two-pointer algorithm",
  lessons: [
    {
      id: "lesson-01-variables",
      title: "Variables & Print",
      description: "Store data in variables and output it to the console.",
      xpReward: 20,
      exercises: [
        {
          id: "ex-01-variables-code",
          type: "code",
          prompt:
            'Create a variable named `hero` set to `"Finn"` and a variable named `level` set to `1`.',
          starterCode: '# Define your variables below\nhero = ""\nlevel = 0\n',
          solutionCode: 'hero = "Finn"\nlevel = 1\n',
          testCode:
            'assert hero == "Finn", "hero should be Finn"\nassert level == 1, "level should be 1"',
          hints: [
            'Strings in Python are wrapped in quotes: "Finn"',
            "Numbers do not need quotes: level = 1",
          ],
        },
      ],
    },
    {
      id: "lesson-02-loops-lists",
      title: "Loops & Lists",
      description: "Iterate through collections cleanly with for-loops.",
      xpReward: 30,
      exercises: [
        {
          id: "ex-02-loops-quiz",
          type: "quiz",
          prompt: "What does this Python snippet print?",
          codeSnippet: "nums = [2, 4, 6]\nprint(len(nums))",
          options: ["2", "3", "6", "12"],
          correctIndex: 1,
          explanation:
            "len() returns the number of items in the list, which is 3.",
        },
        {
          id: "ex-02-loops-code",
          type: "code",
          prompt:
            "Write a function `sum_list(nums)` that returns the total sum of all numbers in `nums`.",
          starterCode:
            "def sum_list(nums):\n    total = 0\n    # Add your loop here\n    return total\n",
          solutionCode:
            "def sum_list(nums):\n    total = 0\n    for n in nums:\n        total += n\n    return total\n",
          testCode:
            "assert sum_list([1, 2, 3]) == 6\nassert sum_list([10, -5]) == 5\nassert sum_list([]) == 0",
          hints: ["Use `for n in nums:` to visit each number one by one."],
        },
      ],
    },
    {
      id: "lesson-03-reverse-string",
      title: "Reverse a String",
      description: "Master the Two-Pointer technique visually, then code it.",
      xpReward: 50,
      exercises: [
        {
          id: "ex-03-reverse-visualizer",
          type: "visualizer",
          prompt: "Step through how Two Pointers swap characters in place.",
          codeLines: [
            "def reverse_string(s):",
            "    l, r = 0, len(s) - 1",
            "    while l < r:",
            "        s[l], s[r] = s[r], s[l]",
            "        l += 1",
            "        r -= 1",
          ],
          steps: [
            {
              activeLine: 2,
              array: ["p", "y", "t", "h", "o", "n"],
              pointers: { l: 0, r: 5 },
              explanation:
                "Start left pointer `l` at index 0 and right pointer `r` at the last index (5).",
            },
            {
              activeLine: 4,
              array: ["n", "y", "t", "h", "o", "p"],
              pointers: { l: 0, r: 5 },
              highlightedIndices: [0, 5],
              explanation: 'Swap s[0] ("p") and s[5] ("n").',
            },
            {
              activeLine: 4,
              array: ["n", "o", "t", "h", "y", "p"],
              pointers: { l: 1, r: 4 },
              highlightedIndices: [1, 4],
              explanation:
                'Move pointers inward (l=1, r=4) and swap "y" with "o".',
            },
            {
              activeLine: 4,
              array: ["n", "o", "h", "t", "y", "p"],
              pointers: { l: 2, r: 3 },
              highlightedIndices: [2, 3],
              explanation:
                'Move pointers inward (l=2, r=3) and swap "t" with "h". Done!',
            },
          ],
        },
        {
          id: "ex-03-reverse-code",
          type: "code",
          prompt:
            "Now implement `reverse_string(s)` in place using two pointers (`s` is a list of characters).",
          starterCode:
            "def reverse_string(s):\n    l, r = 0, len(s) - 1\n    # Your while loop here\n",
          solutionCode:
            "def reverse_string(s):\n    l, r = 0, len(s) - 1\n    while l < r:\n        s[l], s[r] = s[r], s[l]\n        l += 1\n        r -= 1\n",
          testCode:
            'chars = list("python")\nreverse_string(chars)\nassert chars == list("nohtyp")',
          hints: [
            "In Python, you can swap two values in one line: `s[l], s[r] = s[r], s[l]`",
          ],
        },
      ],
    },
  ],
};
