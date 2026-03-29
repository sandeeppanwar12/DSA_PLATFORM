require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Problem = require('../models/problem');
const User = require('../models/user');

// ─────────────────────────────────────────────
// PROBLEMS DATA
// ─────────────────────────────────────────────
const problems = [

  // ══════════════════════════════════════════
  // ARRAY — EASY
  // ══════════════════════════════════════════
  {
    title: "Two Sum",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return **indices** of the two numbers such that they add up to target.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

**Example 1:**
\`\`\`
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,4], target = 6
Output: [1,2]
\`\`\`

**Constraints:**
- 2 ≤ nums.length ≤ 10⁴
- -10⁹ ≤ nums[i] ≤ 10⁹
- Only one valid answer exists.`,
    difficulty: "easy",
    tags: "array",
    visibleTestCases: [
      { input: "4\n2 7 11 15\n9", output: "0 1", explanation: "nums[0] + nums[1] = 2 + 7 = 9" },
      { input: "3\n3 2 4\n6", output: "1 2", explanation: "nums[1] + nums[2] = 2 + 4 = 6" },
      { input: "2\n3 3\n6", output: "0 1", explanation: "nums[0] + nums[1] = 3 + 3 = 6" },
    ],
    hiddenTestCases: [
      { input: "5\n1 5 3 7 2\n9", output: "2 3" },
      { input: "4\n0 4 3 0\n0", output: "0 3" },
      { input: "6\n-1 -2 -3 -4 -5 -6\n-8", output: "2 4" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    // Write your code here\n}\n\nint main(){\n    int n; cin >> n;\n    vector<int> nums(n);\n    for(int i=0;i<n;i++) cin >> nums[i];\n    int target; cin >> target;\n    vector<int> res = twoSum(nums, target);\n    cout << res[0] << " " << res[1];\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int[] twoSum(int[] nums, int target) {\n        // Write your code here\n        return new int[]{};\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for(int i=0;i<n;i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        int[] res = twoSum(nums, target);\n        System.out.println(res[0] + " " + res[1]);\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n = parseInt(lines[0]);\n    const nums = lines[1].split(' ').map(Number);\n    const target = parseInt(lines[2]);\n    function twoSum(nums, target) {\n        // Write your code here\n    }\n    const res = twoSum(nums, target);\n    console.log(res[0] + ' ' + res[1]);\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nvector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int,int> mp;\n    for(int i=0;i<nums.size();i++){\n        if(mp.count(target-nums[i])) return {mp[target-nums[i]], i};\n        mp[nums[i]] = i;\n    }\n    return {};\n}\nint main(){\n    int n; cin>>n;\n    vector<int> nums(n);\n    for(int i=0;i<n;i++) cin>>nums[i];\n    int target; cin>>target;\n    vector<int> res = twoSum(nums,target);\n    cout<<res[0]<<" "<<res[1];\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int[] twoSum(int[] nums, int target) {\n        Map<Integer,Integer> map = new HashMap<>();\n        for(int i=0;i<nums.length;i++){\n            if(map.containsKey(target-nums[i])) return new int[]{map.get(target-nums[i]),i};\n            map.put(nums[i],i);\n        }\n        return new int[]{};\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n=sc.nextInt(); int[] nums=new int[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextInt();\n        int target=sc.nextInt();\n        int[] res=twoSum(nums,target);\n        System.out.println(res[0]+" "+res[1]);\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n = parseInt(lines[0]);\n    const nums = lines[1].split(' ').map(Number);\n    const target = parseInt(lines[2]);\n    function twoSum(nums, target) {\n        const map = new Map();\n        for(let i=0;i<nums.length;i++){\n            if(map.has(target-nums[i])) return [map.get(target-nums[i]), i];\n            map.set(nums[i], i);\n        }\n    }\n    const res = twoSum(nums, target);\n    console.log(res[0] + ' ' + res[1]);\n});` },
    ],
  },

  {
    title: "Best Time to Buy and Sell Stock",
    description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i\`th day.

You want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.

Return the **maximum profit** you can achieve. If you cannot achieve any profit, return \`0\`.

**Example 1:**
\`\`\`
Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price=1) and sell on day 5 (price=6), profit = 6-1 = 5.
\`\`\`

**Example 2:**
\`\`\`
Input: prices = [7,6,4,3,1]
Output: 0
Explanation: No profit is possible.
\`\`\`

**Constraints:**
- 1 ≤ prices.length ≤ 10⁵
- 0 ≤ prices[i] ≤ 10⁴`,
    difficulty: "easy",
    tags: "array",
    visibleTestCases: [
      { input: "6\n7 1 5 3 6 4", output: "5", explanation: "Buy at 1, sell at 6" },
      { input: "5\n7 6 4 3 1", output: "0", explanation: "Prices only decrease, no profit possible" },
      { input: "4\n1 2 3 4", output: "3", explanation: "Buy at 1, sell at 4" },
    ],
    hiddenTestCases: [
      { input: "1\n5", output: "0" },
      { input: "6\n2 4 1 7 3 9", output: "8" },
      { input: "5\n3 3 3 3 3", output: "0" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint maxProfit(vector<int>& prices) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    vector<int> prices(n);\n    for(int i=0;i<n;i++) cin>>prices[i];\n    cout<<maxProfit(prices);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int maxProfit(int[] prices) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] prices = new int[n];\n        for(int i=0;i<n;i++) prices[i] = sc.nextInt();\n        System.out.println(maxProfit(prices));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n = parseInt(lines[0]);\n    const prices = lines[1].split(' ').map(Number);\n    function maxProfit(prices) {\n        // Write your code here\n    }\n    console.log(maxProfit(prices));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nint maxProfit(vector<int>& prices) {\n    int minP=INT_MAX, maxP=0;\n    for(int p:prices){ minP=min(minP,p); maxP=max(maxP,p-minP); }\n    return maxP;\n}\nint main(){\n    int n; cin>>n;\n    vector<int> prices(n);\n    for(int i=0;i<n;i++) cin>>prices[i];\n    cout<<maxProfit(prices);\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int maxProfit(int[] prices) {\n        int min=Integer.MAX_VALUE, max=0;\n        for(int p:prices){ min=Math.min(min,p); max=Math.max(max,p-min); }\n        return max;\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] p=new int[n];\n        for(int i=0;i<n;i++) p[i]=sc.nextInt();\n        System.out.println(maxProfit(p));\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const prices = lines[1].split(' ').map(Number);\n    let min=Infinity, max=0;\n    for(let p of prices){ min=Math.min(min,p); max=Math.max(max,p-min); }\n    console.log(max);\n});` },
    ],
  },

  {
    title: "Contains Duplicate",
    description: `Given an integer array \`nums\`, return \`true\` if any value appears **at least twice** in the array, and return \`false\` if every element is distinct.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,1]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1,2,3,4]
Output: false
\`\`\`

**Constraints:**
- 1 ≤ nums.length ≤ 10⁵
- -10⁹ ≤ nums[i] ≤ 10⁹`,
    difficulty: "easy",
    tags: "array",
    visibleTestCases: [
      { input: "4\n1 2 3 1", output: "true", explanation: "1 appears at index 0 and 3" },
      { input: "4\n1 2 3 4", output: "false", explanation: "All elements are distinct" },
      { input: "5\n1 1 1 3 3", output: "true", explanation: "Multiple duplicates exist" },
    ],
    hiddenTestCases: [
      { input: "1\n1", output: "false" },
      { input: "6\n-1 0 1 -1 0 1", output: "true" },
      { input: "3\n100 200 300", output: "false" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nbool containsDuplicate(vector<int>& nums) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    vector<int> nums(n);\n    for(int i=0;i<n;i++) cin>>nums[i];\n    cout<<(containsDuplicate(nums)?"true":"false");\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static boolean containsDuplicate(int[] nums) {\n        // Write your code here\n        return false;\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextInt();\n        System.out.println(containsDuplicate(nums));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const nums = lines[1].split(' ').map(Number);\n    function containsDuplicate(nums) {\n        // Write your code here\n    }\n    console.log(containsDuplicate(nums).toString());\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nbool containsDuplicate(vector<int>& nums) {\n    unordered_set<int> s(nums.begin(),nums.end());\n    return s.size()!=nums.size();\n}\nint main(){\n    int n; cin>>n;\n    vector<int> nums(n);\n    for(int i=0;i<n;i++) cin>>nums[i];\n    cout<<(containsDuplicate(nums)?"true":"false");\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static boolean containsDuplicate(int[] nums) {\n        Set<Integer> s = new HashSet<>();\n        for(int n:nums) if(!s.add(n)) return true;\n        return false;\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] nums=new int[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextInt();\n        System.out.println(containsDuplicate(nums));\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const nums = lines[1].split(' ').map(Number);\n    console.log((new Set(nums).size !== nums.length).toString());\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // ARRAY — MEDIUM
  // ══════════════════════════════════════════
  {
    title: "Maximum Subarray",
    description: `Given an integer array \`nums\`, find the subarray with the **largest sum**, and return its sum.

**Example 1:**
\`\`\`
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6
Explanation: The subarray [4,-1,2,1] has the largest sum = 6.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1]
Output: 1
\`\`\`

**Constraints:**
- 1 ≤ nums.length ≤ 10⁵
- -10⁴ ≤ nums[i] ≤ 10⁴

**Follow up:** Can you solve it in O(n) time? (Kadane's Algorithm)`,
    difficulty: "medium",
    tags: "array",
    visibleTestCases: [
      { input: "9\n-2 1 -3 4 -1 2 1 -5 4", output: "6", explanation: "[4,-1,2,1] has sum 6" },
      { input: "1\n1", output: "1", explanation: "Single element" },
      { input: "5\n5 4 -1 7 8", output: "23", explanation: "Entire array" },
    ],
    hiddenTestCases: [
      { input: "4\n-1 -2 -3 -4", output: "-1" },
      { input: "6\n1 -1 1 -1 1 -1", output: "1" },
      { input: "8\n-2 -3 4 -1 -2 1 5 -3", output: "7" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint maxSubArray(vector<int>& nums) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    vector<int> nums(n);\n    for(int i=0;i<n;i++) cin>>nums[i];\n    cout<<maxSubArray(nums);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int maxSubArray(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] nums=new int[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextInt();\n        System.out.println(maxSubArray(nums));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const nums = lines[1].split(' ').map(Number);\n    function maxSubArray(nums) {\n        // Write your code here\n    }\n    console.log(maxSubArray(nums));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nint maxSubArray(vector<int>& nums) {\n    int cur=nums[0], best=nums[0];\n    for(int i=1;i<nums.size();i++){\n        cur=max(nums[i],cur+nums[i]);\n        best=max(best,cur);\n    }\n    return best;\n}\nint main(){\n    int n; cin>>n;\n    vector<int> nums(n);\n    for(int i=0;i<n;i++) cin>>nums[i];\n    cout<<maxSubArray(nums);\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int maxSubArray(int[] nums) {\n        int cur=nums[0], best=nums[0];\n        for(int i=1;i<nums.length;i++){\n            cur=Math.max(nums[i],cur+nums[i]);\n            best=Math.max(best,cur);\n        }\n        return best;\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] nums=new int[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextInt();\n        System.out.println(maxSubArray(nums));\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const nums = lines[1].split(' ').map(Number);\n    let cur=nums[0], best=nums[0];\n    for(let i=1;i<nums.length;i++){\n        cur=Math.max(nums[i],cur+nums[i]);\n        best=Math.max(best,cur);\n    }\n    console.log(best);\n});` },
    ],
  },

  {
    title: "Product of Array Except Self",
    description: `Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`.

The product of any prefix or suffix of \`nums\` is **guaranteed** to fit in a 32-bit integer.

You must write an algorithm that runs in **O(n)** time and **without using the division operation**.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,4]
Output: [24,12,8,6]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-1,1,0,-3,3]
Output: [0,0,9,0,0]
\`\`\`

**Constraints:**
- 2 ≤ nums.length ≤ 10⁵
- -30 ≤ nums[i] ≤ 30`,
    difficulty: "medium",
    tags: "array",
    visibleTestCases: [
      { input: "4\n1 2 3 4", output: "24 12 8 6", explanation: "Each element is product of rest" },
      { input: "5\n-1 1 0 -3 3", output: "0 0 9 0 0", explanation: "Zero makes most products 0" },
      { input: "3\n2 3 4", output: "12 8 6", explanation: "Prefix-suffix products" },
    ],
    hiddenTestCases: [
      { input: "2\n1 1", output: "1 1" },
      { input: "4\n0 0 0 0", output: "0 0 0 0" },
      { input: "5\n1 2 3 4 5", output: "120 60 40 30 24" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nvector<int> productExceptSelf(vector<int>& nums) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    vector<int> nums(n);\n    for(int i=0;i<n;i++) cin>>nums[i];\n    vector<int> res = productExceptSelf(nums);\n    for(int i=0;i<res.size();i++) cout<<res[i]<<(i+1<res.size()?" ":"");\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int[] productExceptSelf(int[] nums) {\n        // Write your code here\n        return new int[]{};\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] nums=new int[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextInt();\n        int[] res=productExceptSelf(nums);\n        StringBuilder sb=new StringBuilder();\n        for(int i=0;i<res.length;i++) sb.append(res[i]).append(i+1<res.length?" ":"");\n        System.out.println(sb);\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const nums = lines[1].split(' ').map(Number);\n    function productExceptSelf(nums) {\n        // Write your code here\n    }\n    console.log(productExceptSelf(nums).join(' '));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nvector<int> productExceptSelf(vector<int>& nums) {\n    int n=nums.size();\n    vector<int> res(n,1);\n    int pre=1;\n    for(int i=0;i<n;i++){ res[i]=pre; pre*=nums[i]; }\n    int suf=1;\n    for(int i=n-1;i>=0;i--){ res[i]*=suf; suf*=nums[i]; }\n    return res;\n}\nint main(){\n    int n; cin>>n;\n    vector<int> nums(n);\n    for(int i=0;i<n;i++) cin>>nums[i];\n    vector<int> res=productExceptSelf(nums);\n    for(int i=0;i<res.size();i++) cout<<res[i]<<(i+1<(int)res.size()?" ":"");\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int[] productExceptSelf(int[] nums) {\n        int n=nums.length; int[] res=new int[n];\n        int pre=1;\n        for(int i=0;i<n;i++){ res[i]=pre; pre*=nums[i]; }\n        int suf=1;\n        for(int i=n-1;i>=0;i--){ res[i]*=suf; suf*=nums[i]; }\n        return res;\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] nums=new int[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextInt();\n        int[] res=productExceptSelf(nums);\n        StringBuilder sb=new StringBuilder();\n        for(int i=0;i<res.length;i++) sb.append(res[i]).append(i+1<res.length?" ":"");\n        System.out.println(sb);\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const nums = lines[1].split(' ').map(Number);\n    const n=nums.length, res=new Array(n).fill(1);\n    let pre=1;\n    for(let i=0;i<n;i++){ res[i]=pre; pre*=nums[i]; }\n    let suf=1;\n    for(let i=n-1;i>=0;i--){ res[i]*=suf; suf*=nums[i]; }\n    console.log(res.join(' '));\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // ARRAY — HARD
  // ══════════════════════════════════════════
  {
    title: "Trapping Rain Water",
    description: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can trap after raining.

**Example 1:**
\`\`\`
Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
\`\`\`

**Example 2:**
\`\`\`
Input: height = [4,2,0,3,2,5]
Output: 9
\`\`\`

**Constraints:**
- n == height.length
- 1 ≤ n ≤ 2 × 10⁴
- 0 ≤ height[i] ≤ 10⁵`,
    difficulty: "hard",
    tags: "array",
    visibleTestCases: [
      { input: "12\n0 1 0 2 1 0 1 3 2 1 2 1", output: "6", explanation: "Classic trapping rain water example" },
      { input: "6\n4 2 0 3 2 5", output: "9", explanation: "Water trapped between walls" },
      { input: "4\n1 0 1 0", output: "1", explanation: "One unit trapped" },
    ],
    hiddenTestCases: [
      { input: "1\n0", output: "0" },
      { input: "5\n0 0 0 0 0", output: "0" },
      { input: "6\n3 0 2 0 4 0", output: "7" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint trap(vector<int>& height) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    vector<int> h(n);\n    for(int i=0;i<n;i++) cin>>h[i];\n    cout<<trap(h);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int trap(int[] height) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] h=new int[n];\n        for(int i=0;i<n;i++) h[i]=sc.nextInt();\n        System.out.println(trap(h));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const height = lines[1].split(' ').map(Number);\n    function trap(height) {\n        // Write your code here\n    }\n    console.log(trap(height));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nint trap(vector<int>& h) {\n    int l=0,r=h.size()-1,lm=0,rm=0,res=0;\n    while(l<r){\n        if(h[l]<h[r]){\n            h[l]>=lm?lm=h[l]:res+=lm-h[l]; l++;\n        } else {\n            h[r]>=rm?rm=h[r]:res+=rm-h[r]; r--;\n        }\n    }\n    return res;\n}\nint main(){\n    int n; cin>>n;\n    vector<int> h(n);\n    for(int i=0;i<n;i++) cin>>h[i];\n    cout<<trap(h);\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int trap(int[] h) {\n        int l=0,r=h.length-1,lm=0,rm=0,res=0;\n        while(l<r){\n            if(h[l]<h[r]){\n                if(h[l]>=lm) lm=h[l]; else res+=lm-h[l]; l++;\n            } else {\n                if(h[r]>=rm) rm=h[r]; else res+=rm-h[r]; r--;\n            }\n        }\n        return res;\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] h=new int[n];\n        for(int i=0;i<n;i++) h[i]=sc.nextInt();\n        System.out.println(trap(h));\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const h = lines[1].split(' ').map(Number);\n    let l=0,r=h.length-1,lm=0,rm=0,res=0;\n    while(l<r){\n        if(h[l]<h[r]){\n            h[l]>=lm?lm=h[l]:res+=lm-h[l]; l++;\n        } else {\n            h[r]>=rm?rm=h[r]:res+=rm-h[r]; r--;\n        }\n    }\n    console.log(res);\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // LINKED LIST — EASY
  // ══════════════════════════════════════════
  {
    title: "Reverse Linked List",
    description: `Given the head of a singly linked list, reverse the list, and return the reversed list.

**Example 1:**
\`\`\`
Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1,2]
Output: [2,1]
\`\`\`

**Constraints:**
- The number of nodes in the list is in the range [0, 5000].
- -5000 ≤ Node.val ≤ 5000

**Follow up:** Can you solve it iteratively AND recursively?`,
    difficulty: "easy",
    tags: "linkedList",
    visibleTestCases: [
      { input: "5\n1 2 3 4 5", output: "5 4 3 2 1", explanation: "List reversed" },
      { input: "2\n1 2", output: "2 1", explanation: "Two nodes swapped" },
      { input: "1\n1", output: "1", explanation: "Single node unchanged" },
    ],
    hiddenTestCases: [
      { input: "0\n", output: "" },
      { input: "6\n10 20 30 40 50 60", output: "60 50 40 30 20 10" },
      { input: "4\n-1 0 1 2", output: "2 1 0 -1" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nstruct ListNode {\n    int val; ListNode* next;\n    ListNode(int x):val(x),next(nullptr){}\n};\nListNode* reverseList(ListNode* head) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    if(n==0){ return 0; }\n    ListNode* dummy=new ListNode(0);\n    ListNode* cur=dummy;\n    for(int i=0;i<n;i++){ int v; cin>>v; cur->next=new ListNode(v); cur=cur->next; }\n    ListNode* res=reverseList(dummy->next);\n    while(res){ cout<<res->val<<(res->next?" ":""); res=res->next; }\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int x){val=x;} }\n    public static ListNode reverseList(ListNode head) {\n        // Write your code here\n        return null;\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt();\n        if(n==0){ return; }\n        ListNode dummy=new ListNode(0), cur=dummy;\n        for(int i=0;i<n;i++){ cur.next=new ListNode(sc.nextInt()); cur=cur.next; }\n        ListNode res=reverseList(dummy.next);\n        StringBuilder sb=new StringBuilder();\n        while(res!=null){ sb.append(res.val).append(res.next!=null?" ":""); res=res.next; }\n        System.out.println(sb);\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n = parseInt(lines[0]);\n    if(n===0){ console.log(''); return; }\n    class ListNode { constructor(v){ this.val=v; this.next=null; } }\n    const nums = lines[1].split(' ').map(Number);\n    let dummy=new ListNode(0), cur=dummy;\n    for(let v of nums){ cur.next=new ListNode(v); cur=cur.next; }\n    function reverseList(head) {\n        // Write your code here\n    }\n    let res=reverseList(dummy.next);\n    let out=[];\n    while(res){ out.push(res.val); res=res.next; }\n    console.log(out.join(' '));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x):val(x),next(nullptr){} };\nListNode* reverseList(ListNode* head) {\n    ListNode* prev=nullptr, *cur=head;\n    while(cur){ auto nxt=cur->next; cur->next=prev; prev=cur; cur=nxt; }\n    return prev;\n}\nint main(){\n    int n; cin>>n;\n    if(n==0) return 0;\n    ListNode* dummy=new ListNode(0),*cur=dummy;\n    for(int i=0;i<n;i++){ int v; cin>>v; cur->next=new ListNode(v); cur=cur->next; }\n    ListNode* res=reverseList(dummy->next);\n    while(res){ cout<<res->val<<(res->next?" ":""); res=res->next; }\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int x){val=x;} }\n    public static ListNode reverseList(ListNode head) {\n        ListNode prev=null,cur=head;\n        while(cur!=null){ ListNode nxt=cur.next; cur.next=prev; prev=cur; cur=nxt; }\n        return prev;\n    }\n    public static void main(String[] args) {\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt();\n        if(n==0) return;\n        ListNode dummy=new ListNode(0),cur=dummy;\n        for(int i=0;i<n;i++){ cur.next=new ListNode(sc.nextInt()); cur=cur.next; }\n        ListNode res=reverseList(dummy.next);\n        StringBuilder sb=new StringBuilder();\n        while(res!=null){ sb.append(res.val).append(res.next!=null?" ":""); res=res.next; }\n        System.out.println(sb);\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n=parseInt(lines[0]);\n    if(n===0){ console.log(''); return; }\n    class ListNode { constructor(v){ this.val=v; this.next=null; } }\n    const nums=lines[1].split(' ').map(Number);\n    let dummy=new ListNode(0),cur=dummy;\n    for(let v of nums){ cur.next=new ListNode(v); cur=cur.next; }\n    function reverseList(head){\n        let prev=null,c=head;\n        while(c){ let nxt=c.next; c.next=prev; prev=c; c=nxt; }\n        return prev;\n    }\n    let res=reverseList(dummy.next),out=[];\n    while(res){ out.push(res.val); res=res.next; }\n    console.log(out.join(' '));\n});` },
    ],
  },

  {
    title: "Merge Two Sorted Lists",
    description: `You are given the heads of two sorted linked lists \`list1\` and \`list2\`.

Merge the two lists into one **sorted** list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.

**Example 1:**
\`\`\`
Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]
\`\`\`

**Example 2:**
\`\`\`
Input: list1 = [], list2 = []
Output: []
\`\`\`

**Constraints:**
- The number of nodes in both lists is in range [0, 50].
- -100 ≤ Node.val ≤ 100
- Both lists are sorted in non-decreasing order.`,
    difficulty: "easy",
    tags: "linkedList",
    visibleTestCases: [
      { input: "3\n1 2 4\n3\n1 3 4", output: "1 1 2 3 4 4", explanation: "Both lists merged in sorted order" },
      { input: "0\n\n0\n", output: "", explanation: "Both empty lists" },
      { input: "1\n0\n1\n0", output: "0 0", explanation: "Two single nodes" },
    ],
    hiddenTestCases: [
      { input: "3\n1 3 5\n3\n2 4 6", output: "1 2 3 4 5 6" },
      { input: "2\n1 2\n0\n", output: "1 2" },
      { input: "4\n1 2 3 4\n4\n5 6 7 8", output: "1 2 3 4 5 6 7 8" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x):val(x),next(nullptr){} };\nListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {\n    // Write your code here\n}\nListNode* build(int n){\n    if(n==0) return nullptr;\n    ListNode* d=new ListNode(0),*c=d;\n    for(int i=0;i<n;i++){ int v; cin>>v; c->next=new ListNode(v); c=c->next; }\n    return d->next;\n}\nvoid print(ListNode* h){ while(h){ cout<<h->val<<(h->next?" ":""); h=h->next; } }\nint main(){\n    int n; cin>>n; ListNode* l1=build(n);\n    int m; cin>>m; ListNode* l2=build(m);\n    print(mergeTwoLists(l1,l2));\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int x){val=x;} }\n    public static ListNode mergeTwoLists(ListNode l1, ListNode l2) {\n        // Write your code here\n        return null;\n    }\n    static ListNode build(Scanner sc, int n){\n        ListNode d=new ListNode(0),c=d;\n        for(int i=0;i<n;i++){ c.next=new ListNode(sc.nextInt()); c=c.next; }\n        return d.next;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); ListNode l1=build(sc,n);\n        int m=sc.nextInt(); ListNode l2=build(sc,m);\n        ListNode res=mergeTwoLists(l1,l2);\n        StringBuilder sb=new StringBuilder();\n        while(res!=null){ sb.append(res.val).append(res.next!=null?" ":""); res=res.next; }\n        System.out.println(sb);\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    class ListNode { constructor(v){ this.val=v; this.next=null; } }\n    function build(nums){ let d=new ListNode(0),c=d; for(let v of nums){ c.next=new ListNode(v); c=c.next; } return d.next; }\n    const n=parseInt(lines[0]);\n    const l1=n>0?build(lines[1].split(' ').map(Number)):null;\n    const m=parseInt(lines[2]);\n    const l2=m>0?build(lines[3].split(' ').map(Number)):null;\n    function mergeTwoLists(l1,l2){\n        // Write your code here\n    }\n    let res=mergeTwoLists(l1,l2),out=[];\n    while(res){ out.push(res.val); res=res.next; }\n    console.log(out.join(' '));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x):val(x),next(nullptr){} };\nListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {\n    ListNode d(0); ListNode* c=&d;\n    while(l1&&l2){ if(l1->val<=l2->val){ c->next=l1; l1=l1->next; } else { c->next=l2; l2=l2->next; } c=c->next; }\n    c->next=l1?l1:l2;\n    return d.next;\n}\nListNode* build(int n){ if(!n) return nullptr; ListNode* d=new ListNode(0),*c=d; for(int i=0;i<n;i++){ int v; cin>>v; c->next=new ListNode(v); c=c->next; } return d->next; }\nvoid print(ListNode* h){ while(h){ cout<<h->val<<(h->next?" ":""); h=h->next; } }\nint main(){ int n; cin>>n; auto l1=build(n); int m; cin>>m; auto l2=build(m); print(mergeTwoLists(l1,l2)); }` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int x){val=x;} }\n    public static ListNode mergeTwoLists(ListNode l1, ListNode l2) {\n        ListNode d=new ListNode(0),c=d;\n        while(l1!=null&&l2!=null){ if(l1.val<=l2.val){ c.next=l1; l1=l1.next; } else { c.next=l2; l2=l2.next; } c=c.next; }\n        c.next=l1!=null?l1:l2;\n        return d.next;\n    }\n    static ListNode build(Scanner sc,int n){ ListNode d=new ListNode(0),c=d; for(int i=0;i<n;i++){ c.next=new ListNode(sc.nextInt()); c=c.next; } return d.next; }\n    public static void main(String[] args){ Scanner sc=new Scanner(System.in); int n=sc.nextInt(); ListNode l1=build(sc,n); int m=sc.nextInt(); ListNode l2=build(sc,m); ListNode r=mergeTwoLists(l1,l2); StringBuilder sb=new StringBuilder(); while(r!=null){ sb.append(r.val).append(r.next!=null?" ":""); r=r.next; } System.out.println(sb); }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    class ListNode { constructor(v){ this.val=v; this.next=null; } }\n    function build(nums){ let d=new ListNode(0),c=d; for(let v of nums){ c.next=new ListNode(v); c=c.next; } return d.next; }\n    const n=parseInt(lines[0]);\n    const l1=n>0?build(lines[1].split(' ').map(Number)):null;\n    const m=parseInt(lines[2]);\n    const l2=m>0?build(lines[3].split(' ').map(Number)):null;\n    function mergeTwoLists(a,b){\n        let d=new ListNode(0),c=d;\n        while(a&&b){ if(a.val<=b.val){ c.next=a; a=a.next; } else { c.next=b; b=b.next; } c=c.next; }\n        c.next=a||b;\n        return d.next;\n    }\n    let res=mergeTwoLists(l1,l2),out=[];\n    while(res){ out.push(res.val); res=res.next; }\n    console.log(out.join(' '));\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // LINKED LIST — MEDIUM
  // ══════════════════════════════════════════
  {
    title: "Remove Nth Node From End of List",
    description: `Given the \`head\` of a linked list, remove the **nth node from the end** of the list and return its head.

**Example 1:**
\`\`\`
Input: head = [1,2,3,4,5], n = 2
Output: [1,2,3,5]
\`\`\`

**Example 2:**
\`\`\`
Input: head = [1], n = 1
Output: []
\`\`\`

**Constraints:**
- The number of nodes is sz.
- 1 ≤ sz ≤ 30
- 0 ≤ Node.val ≤ 100
- 1 ≤ n ≤ sz

**Follow up:** Can you do this in **one pass**?`,
    difficulty: "medium",
    tags: "linkedList",
    visibleTestCases: [
      { input: "5\n1 2 3 4 5\n2", output: "1 2 3 5", explanation: "4th node (2nd from end) removed" },
      { input: "1\n1\n1", output: "", explanation: "Single node removed" },
      { input: "2\n1 2\n1", output: "1", explanation: "Last node removed" },
    ],
    hiddenTestCases: [
      { input: "5\n1 2 3 4 5\n5", output: "2 3 4 5" },
      { input: "3\n1 2 3\n2", output: "1 3" },
      { input: "4\n1 2 3 4\n4", output: "2 3 4" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x):val(x),next(nullptr){} };\nListNode* removeNthFromEnd(ListNode* head, int n) {\n    // Write your code here\n}\nint main(){\n    int sz; cin>>sz;\n    ListNode* d=new ListNode(0),*c=d;\n    for(int i=0;i<sz;i++){ int v; cin>>v; c->next=new ListNode(v); c=c->next; }\n    int n; cin>>n;\n    ListNode* res=removeNthFromEnd(d->next,n);\n    while(res){ cout<<res->val<<(res->next?" ":""); res=res->next; }\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int x){val=x;} }\n    public static ListNode removeNthFromEnd(ListNode head, int n) {\n        // Write your code here\n        return null;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int sz=sc.nextInt();\n        ListNode d=new ListNode(0),c=d;\n        for(int i=0;i<sz;i++){ c.next=new ListNode(sc.nextInt()); c=c.next; }\n        int n=sc.nextInt();\n        ListNode res=removeNthFromEnd(d.next,n);\n        StringBuilder sb=new StringBuilder();\n        while(res!=null){ sb.append(res.val).append(res.next!=null?" ":""); res=res.next; }\n        System.out.println(sb);\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    class ListNode { constructor(v){ this.val=v; this.next=null; } }\n    const sz=parseInt(lines[0]);\n    let d=new ListNode(0),c=d;\n    if(sz>0) for(let v of lines[1].split(' ').map(Number)){ c.next=new ListNode(v); c=c.next; }\n    const n=parseInt(lines[2]);\n    function removeNthFromEnd(head, n) {\n        // Write your code here\n    }\n    let res=removeNthFromEnd(d.next,n),out=[];\n    while(res){ out.push(res.val); res=res.next; }\n    console.log(out.join(' '));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int x):val(x),next(nullptr){} };\nListNode* removeNthFromEnd(ListNode* head, int n) {\n    ListNode* d=new ListNode(0); d->next=head;\n    ListNode* f=d,*s=d;\n    for(int i=0;i<=n;i++) f=f->next;\n    while(f){ f=f->next; s=s->next; }\n    s->next=s->next->next;\n    return d->next;\n}\nint main(){\n    int sz; cin>>sz;\n    ListNode* d=new ListNode(0),*c=d;\n    for(int i=0;i<sz;i++){ int v; cin>>v; c->next=new ListNode(v); c=c->next; }\n    int n; cin>>n;\n    ListNode* res=removeNthFromEnd(d->next,n);\n    while(res){ cout<<res->val<<(res->next?" ":""); res=res->next; }\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    static class ListNode { int val; ListNode next; ListNode(int x){val=x;} }\n    public static ListNode removeNthFromEnd(ListNode head, int n) {\n        ListNode d=new ListNode(0); d.next=head;\n        ListNode f=d,s=d;\n        for(int i=0;i<=n;i++) f=f.next;\n        while(f!=null){ f=f.next; s=s.next; }\n        s.next=s.next.next;\n        return d.next;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int sz=sc.nextInt(); ListNode d=new ListNode(0),c=d;\n        for(int i=0;i<sz;i++){ c.next=new ListNode(sc.nextInt()); c=c.next; }\n        int n=sc.nextInt();\n        ListNode res=removeNthFromEnd(d.next,n);\n        StringBuilder sb=new StringBuilder();\n        while(res!=null){ sb.append(res.val).append(res.next!=null?" ":""); res=res.next; }\n        System.out.println(sb);\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    class ListNode { constructor(v){ this.val=v; this.next=null; } }\n    const sz=parseInt(lines[0]);\n    let d=new ListNode(0),c=d;\n    if(sz>0) for(let v of lines[1].split(' ').map(Number)){ c.next=new ListNode(v); c=c.next; }\n    const n=parseInt(lines[2]);\n    function removeNthFromEnd(head,n){\n        let d=new ListNode(0); d.next=head;\n        let f=d,s=d;\n        for(let i=0;i<=n;i++) f=f.next;\n        while(f){ f=f.next; s=s.next; }\n        s.next=s.next.next;\n        return d.next;\n    }\n    let res=removeNthFromEnd(d.next,n),out=[];\n    while(res){ out.push(res.val); res=res.next; }\n    console.log(out.join(' '));\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // DP — EASY
  // ══════════════════════════════════════════
  {
    title: "Climbing Stairs",
    description: `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb \`1\` or \`2\` steps. In how many distinct ways can you climb to the top?

**Example 1:**
\`\`\`
Input: n = 2
Output: 2
Explanation: 1+1, 2
\`\`\`

**Example 2:**
\`\`\`
Input: n = 3
Output: 3
Explanation: 1+1+1, 1+2, 2+1
\`\`\`

**Constraints:**
- 1 ≤ n ≤ 45`,
    difficulty: "easy",
    tags: "dp",
    visibleTestCases: [
      { input: "2", output: "2", explanation: "Two ways: (1,1) or (2)" },
      { input: "3", output: "3", explanation: "Three ways: (1,1,1),(1,2),(2,1)" },
      { input: "4", output: "5", explanation: "Five distinct ways to climb 4 stairs" },
    ],
    hiddenTestCases: [
      { input: "1", output: "1" },
      { input: "10", output: "89" },
      { input: "45", output: "1836311903" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint climbStairs(int n) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    cout<<climbStairs(n);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int climbStairs(int n) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        System.out.println(climbStairs(sc.nextInt()));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n = parseInt(lines[0]);\n    function climbStairs(n) {\n        // Write your code here\n    }\n    console.log(climbStairs(n));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nint climbStairs(int n) {\n    if(n<=2) return n;\n    int a=1,b=2;\n    for(int i=3;i<=n;i++){ int c=a+b; a=b; b=c; }\n    return b;\n}\nint main(){ int n; cin>>n; cout<<climbStairs(n); }` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int climbStairs(int n) {\n        if(n<=2) return n;\n        int a=1,b=2;\n        for(int i=3;i<=n;i++){ int c=a+b; a=b; b=c; }\n        return b;\n    }\n    public static void main(String[] args){ System.out.println(climbStairs(new Scanner(System.in).nextInt())); }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n=parseInt(lines[0]);\n    if(n<=2){ console.log(n); return; }\n    let a=1,b=2;\n    for(let i=3;i<=n;i++){ let c=a+b; a=b; b=c; }\n    console.log(b);\n});` },
    ],
  },

  {
    title: "House Robber",
    description: `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. The only constraint stopping you from robbing each of them is that **adjacent houses have security systems** connected and it will automatically contact the police if two adjacent houses were broken into on the same night.

Given an integer array \`nums\` representing the amount of money of each house, return the **maximum amount of money** you can rob tonight **without alerting the police**.

**Example 1:**
\`\`\`
Input: nums = [1,2,3,1]
Output: 4
Explanation: Rob house 1 (1) then house 3 (3). Total = 4.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [2,7,9,3,1]
Output: 12
Explanation: Rob house 1 (2), house 3 (9), house 5 (1). Total = 12.
\`\`\`

**Constraints:**
- 1 ≤ nums.length ≤ 100
- 0 ≤ nums[i] ≤ 400`,
    difficulty: "medium",
    tags: "dp",
    visibleTestCases: [
      { input: "4\n1 2 3 1", output: "4", explanation: "Rob houses 0 and 2: 1+3=4" },
      { input: "5\n2 7 9 3 1", output: "12", explanation: "Rob houses 0,2,4: 2+9+1=12" },
      { input: "3\n2 1 1", output: "3", explanation: "Rob first and last: 2+1=3" },
    ],
    hiddenTestCases: [
      { input: "1\n0", output: "0" },
      { input: "2\n5 1", output: "5" },
      { input: "6\n1 2 3 4 5 6", output: "12" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint rob(vector<int>& nums) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    vector<int> nums(n);\n    for(int i=0;i<n;i++) cin>>nums[i];\n    cout<<rob(nums);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int rob(int[] nums) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] nums=new int[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextInt();\n        System.out.println(rob(nums));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const nums = lines[1].split(' ').map(Number);\n    function rob(nums) {\n        // Write your code here\n    }\n    console.log(rob(nums));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nint rob(vector<int>& nums) {\n    int prev=0,cur=0;\n    for(int n:nums){ int t=max(cur,prev+n); prev=cur; cur=t; }\n    return cur;\n}\nint main(){\n    int n; cin>>n; vector<int> nums(n);\n    for(int i=0;i<n;i++) cin>>nums[i];\n    cout<<rob(nums);\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int rob(int[] nums) {\n        int prev=0,cur=0;\n        for(int n:nums){ int t=Math.max(cur,prev+n); prev=cur; cur=t; }\n        return cur;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] nums=new int[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextInt();\n        System.out.println(rob(nums));\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const nums=lines[1].split(' ').map(Number);\n    let prev=0,cur=0;\n    for(let n of nums){ let t=Math.max(cur,prev+n); prev=cur; cur=t; }\n    console.log(cur);\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // DP — MEDIUM
  // ══════════════════════════════════════════
  {
    title: "Coin Change",
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the **fewest number of coins** that you need to make up that amount. If that amount cannot be made up by any combination of the coins, return \`-1\`.

You may assume that you have an **infinite number** of each kind of coin.

**Example 1:**
\`\`\`
Input: coins = [1,5,10,25], amount = 36
Output: 3
Explanation: 25 + 10 + 1 = 36
\`\`\`

**Example 2:**
\`\`\`
Input: coins = [2], amount = 3
Output: -1
\`\`\`

**Constraints:**
- 1 ≤ coins.length ≤ 12
- 1 ≤ coins[i] ≤ 2³¹ - 1
- 0 ≤ amount ≤ 10⁴`,
    difficulty: "medium",
    tags: "dp",
    visibleTestCases: [
      { input: "4\n1 5 10 25\n36", output: "3", explanation: "25+10+1 = 36 using 3 coins" },
      { input: "1\n2\n3", output: "-1", explanation: "Cannot make 3 with only coin of 2" },
      { input: "3\n1 2 5\n11", output: "3", explanation: "5+5+1 = 11 using 3 coins" },
    ],
    hiddenTestCases: [
      { input: "1\n1\n0", output: "0" },
      { input: "3\n1 2 5\n100", output: "20" },
      { input: "2\n3 5\n7", output: "-1" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint coinChange(vector<int>& coins, int amount) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    vector<int> coins(n);\n    for(int i=0;i<n;i++) cin>>coins[i];\n    int amount; cin>>amount;\n    cout<<coinChange(coins,amount);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int coinChange(int[] coins, int amount) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] coins=new int[n];\n        for(int i=0;i<n;i++) coins[i]=sc.nextInt();\n        System.out.println(coinChange(coins,sc.nextInt()));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const coins = lines[1].split(' ').map(Number);\n    const amount = parseInt(lines[2]);\n    function coinChange(coins, amount) {\n        // Write your code here\n    }\n    console.log(coinChange(coins, amount));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nint coinChange(vector<int>& coins, int amount) {\n    vector<int> dp(amount+1,amount+1);\n    dp[0]=0;\n    for(int i=1;i<=amount;i++) for(int c:coins) if(c<=i) dp[i]=min(dp[i],dp[i-c]+1);\n    return dp[amount]>amount?-1:dp[amount];\n}\nint main(){\n    int n; cin>>n; vector<int> coins(n);\n    for(int i=0;i<n;i++) cin>>coins[i];\n    int a; cin>>a; cout<<coinChange(coins,a);\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int coinChange(int[] coins, int amount) {\n        int[] dp=new int[amount+1]; Arrays.fill(dp,amount+1); dp[0]=0;\n        for(int i=1;i<=amount;i++) for(int c:coins) if(c<=i) dp[i]=Math.min(dp[i],dp[i-c]+1);\n        return dp[amount]>amount?-1:dp[amount];\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] coins=new int[n];\n        for(int i=0;i<n;i++) coins[i]=sc.nextInt();\n        System.out.println(coinChange(coins,sc.nextInt()));\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const coins=lines[1].split(' ').map(Number);\n    const amount=parseInt(lines[2]);\n    const dp=new Array(amount+1).fill(amount+1); dp[0]=0;\n    for(let i=1;i<=amount;i++) for(let c of coins) if(c<=i) dp[i]=Math.min(dp[i],dp[i-c]+1);\n    console.log(dp[amount]>amount?-1:dp[amount]);\n});` },
    ],
  },

  {
    title: "Longest Common Subsequence",
    description: `Given two strings \`text1\` and \`text2\`, return the **length of their longest common subsequence**. If there is no common subsequence, return \`0\`.

A **subsequence** of a string is a new string generated from the original string with some characters deleted (can be none) without changing the relative order of the remaining characters.

**Example 1:**
\`\`\`
Input: text1 = "abcde", text2 = "ace"
Output: 3
Explanation: LCS is "ace"
\`\`\`

**Example 2:**
\`\`\`
Input: text1 = "abc", text2 = "abc"
Output: 3
\`\`\`

**Constraints:**
- 1 ≤ text1.length, text2.length ≤ 1000
- text1 and text2 consist of only lowercase English characters.`,
    difficulty: "medium",
    tags: "dp",
    visibleTestCases: [
      { input: "abcde\nace", output: "3", explanation: "LCS is 'ace'" },
      { input: "abc\nabc", output: "3", explanation: "Strings are identical" },
      { input: "abc\ndef", output: "0", explanation: "No common subsequence" },
    ],
    hiddenTestCases: [
      { input: "abcba\nabcbca", output: "5" },
      { input: "a\nb", output: "0" },
      { input: "oxcpqrsvwf\nshmtulqrypy", output: "2" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint longestCommonSubsequence(string text1, string text2) {\n    // Write your code here\n}\nint main(){\n    string t1,t2; cin>>t1>>t2;\n    cout<<longestCommonSubsequence(t1,t2);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int longestCommonSubsequence(String text1, String text2) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        System.out.println(longestCommonSubsequence(sc.next(),sc.next()));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    function longestCommonSubsequence(t1, t2) {\n        // Write your code here\n    }\n    console.log(longestCommonSubsequence(lines[0], lines[1]));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nint longestCommonSubsequence(string t1, string t2) {\n    int m=t1.size(),n=t2.size();\n    vector<vector<int>> dp(m+1,vector<int>(n+1,0));\n    for(int i=1;i<=m;i++) for(int j=1;j<=n;j++)\n        dp[i][j]=t1[i-1]==t2[j-1]?dp[i-1][j-1]+1:max(dp[i-1][j],dp[i][j-1]);\n    return dp[m][n];\n}\nint main(){ string t1,t2; cin>>t1>>t2; cout<<longestCommonSubsequence(t1,t2); }` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int longestCommonSubsequence(String t1, String t2) {\n        int m=t1.length(),n=t2.length();\n        int[][] dp=new int[m+1][n+1];\n        for(int i=1;i<=m;i++) for(int j=1;j<=n;j++)\n            dp[i][j]=t1.charAt(i-1)==t2.charAt(j-1)?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);\n        return dp[m][n];\n    }\n    public static void main(String[] args){ Scanner sc=new Scanner(System.in); System.out.println(longestCommonSubsequence(sc.next(),sc.next())); }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const [t1,t2]=[lines[0],lines[1]];\n    const m=t1.length,n=t2.length;\n    const dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));\n    for(let i=1;i<=m;i++) for(let j=1;j<=n;j++)\n        dp[i][j]=t1[i-1]===t2[j-1]?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);\n    console.log(dp[m][n]);\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // DP — HARD
  // ══════════════════════════════════════════
  {
    title: "Edit Distance",
    description: `Given two strings \`word1\` and \`word2\`, return the **minimum number of operations** required to convert \`word1\` to \`word2\`.

You have the following three operations permitted on a word:
- **Insert** a character
- **Delete** a character
- **Replace** a character

**Example 1:**
\`\`\`
Input: word1 = "horse", word2 = "ros"
Output: 3
Explanation:
horse → rorse (replace 'h' with 'r')
rorse → rose  (delete 'r')
rose  → ros   (delete 'e')
\`\`\`

**Example 2:**
\`\`\`
Input: word1 = "intention", word2 = "execution"
Output: 5
\`\`\`

**Constraints:**
- 0 ≤ word1.length, word2.length ≤ 500`,
    difficulty: "hard",
    tags: "dp",
    visibleTestCases: [
      { input: "horse\nros", output: "3", explanation: "3 operations needed" },
      { input: "intention\nexecution", output: "5", explanation: "5 operations needed" },
      { input: "abc\nabc", output: "0", explanation: "Identical strings" },
    ],
    hiddenTestCases: [
      { input: "\nabc", output: "3" },
      { input: "abc\n", output: "3" },
      { input: "kitten\nsitting", output: "3" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint minDistance(string word1, string word2) {\n    // Write your code here\n}\nint main(){\n    string w1,w2; cin>>w1>>w2;\n    cout<<minDistance(w1,w2);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int minDistance(String word1, String word2) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        System.out.println(minDistance(sc.next(),sc.next()));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    function minDistance(w1, w2) {\n        // Write your code here\n    }\n    console.log(minDistance(lines[0]||'', lines[1]||''));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nint minDistance(string w1, string w2) {\n    int m=w1.size(),n=w2.size();\n    vector<vector<int>> dp(m+1,vector<int>(n+1,0));\n    for(int i=0;i<=m;i++) dp[i][0]=i;\n    for(int j=0;j<=n;j++) dp[0][j]=j;\n    for(int i=1;i<=m;i++) for(int j=1;j<=n;j++)\n        dp[i][j]=w1[i-1]==w2[j-1]?dp[i-1][j-1]:1+min({dp[i-1][j],dp[i][j-1],dp[i-1][j-1]});\n    return dp[m][n];\n}\nint main(){ string w1,w2; cin>>w1>>w2; cout<<minDistance(w1,w2); }` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int minDistance(String w1, String w2) {\n        int m=w1.length(),n=w2.length();\n        int[][] dp=new int[m+1][n+1];\n        for(int i=0;i<=m;i++) dp[i][0]=i;\n        for(int j=0;j<=n;j++) dp[0][j]=j;\n        for(int i=1;i<=m;i++) for(int j=1;j<=n;j++)\n            dp[i][j]=w1.charAt(i-1)==w2.charAt(j-1)?dp[i-1][j-1]:1+Math.min(dp[i-1][j-1],Math.min(dp[i-1][j],dp[i][j-1]));\n        return dp[m][n];\n    }\n    public static void main(String[] args){ Scanner sc=new Scanner(System.in); System.out.println(minDistance(sc.next(),sc.next())); }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const w1=lines[0]||'',w2=lines[1]||'';\n    const m=w1.length,n=w2.length;\n    const dp=Array.from({length:m+1},(_,i)=>new Array(n+1).fill(0).map((_,j)=>i===0?j:j===0?i:0));\n    for(let i=1;i<=m;i++) for(let j=1;j<=n;j++)\n        dp[i][j]=w1[i-1]===w2[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j-1],dp[i-1][j],dp[i][j-1]);\n    console.log(dp[m][n]);\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // GRAPH — EASY
  // ══════════════════════════════════════════
  {
    title: "Find if Path Exists in Graph",
    description: `There is a **bi-directional** graph with \`n\` vertices, where each vertex is labeled from \`0\` to \`n-1\`. The edges in the graph are represented as a 2D integer array \`edges\`, where each \`edges[i] = [ui, vi]\` denotes a bi-directional edge between vertex \`ui\` and vertex \`vi\`.

Given the integer \`n\`, the array \`edges\`, a source vertex \`source\`, and a destination vertex \`destination\`, return \`true\` if there is a **valid path** from source to destination, or \`false\` otherwise.

**Example 1:**
\`\`\`
Input: n=3, edges=[[0,1],[1,2],[2,0]], source=0, destination=2
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: n=6, edges=[[0,1],[0,2],[3,5],[5,4],[4,3]], source=0, destination=5
Output: false
\`\`\`

**Constraints:**
- 1 ≤ n ≤ 2 × 10⁵
- 0 ≤ edges.length ≤ 2 × 10⁵
- 0 ≤ source, destination ≤ n - 1`,
    difficulty: "easy",
    tags: "graph",
    visibleTestCases: [
      { input: "3\n3\n0 1\n1 2\n2 0\n0 2", output: "true", explanation: "Path: 0->1->2" },
      { input: "6\n5\n0 1\n0 2\n3 5\n5 4\n4 3\n0 5", output: "false", explanation: "Two disconnected components" },
      { input: "1\n0\n0 0", output: "true", explanation: "Source equals destination" },
    ],
    hiddenTestCases: [
      { input: "4\n3\n0 1\n1 2\n2 3\n0 3", output: "true" },
      { input: "5\n2\n0 1\n3 4\n0 4", output: "false" },
      { input: "3\n1\n0 2\n0 1", output: "false" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nbool validPath(int n, vector<vector<int>>& edges, int source, int destination) {\n    // Write your code here\n}\nint main(){\n    int n,e; cin>>n>>e;\n    vector<vector<int>> edges(e,vector<int>(2));\n    for(int i=0;i<e;i++) cin>>edges[i][0]>>edges[i][1];\n    int s,d; cin>>s>>d;\n    cout<<(validPath(n,edges,s,d)?"true":"false");\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static boolean validPath(int n, int[][] edges, int source, int destination) {\n        // Write your code here\n        return false;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(),e=sc.nextInt();\n        int[][] edges=new int[e][2];\n        for(int i=0;i<e;i++){ edges[i][0]=sc.nextInt(); edges[i][1]=sc.nextInt(); }\n        System.out.println(validPath(n,edges,sc.nextInt(),sc.nextInt()));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n=parseInt(lines[0]), e=parseInt(lines[1]);\n    const edges=[];\n    for(let i=0;i<e;i++) edges.push(lines[2+i].split(' ').map(Number));\n    const [s,d]=lines[2+e].split(' ').map(Number);\n    function validPath(n, edges, source, destination) {\n        // Write your code here\n    }\n    console.log(validPath(n,edges,s,d).toString());\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nbool validPath(int n, vector<vector<int>>& edges, int src, int dst) {\n    if(src==dst) return true;\n    vector<vector<int>> adj(n);\n    for(auto& e:edges){ adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]); }\n    vector<bool> vis(n,false);\n    queue<int> q; q.push(src); vis[src]=true;\n    while(!q.empty()){\n        int u=q.front(); q.pop();\n        if(u==dst) return true;\n        for(int v:adj[u]) if(!vis[v]){ vis[v]=true; q.push(v); }\n    }\n    return false;\n}\nint main(){\n    int n,e; cin>>n>>e;\n    vector<vector<int>> edges(e,vector<int>(2));\n    for(int i=0;i<e;i++) cin>>edges[i][0]>>edges[i][1];\n    int s,d; cin>>s>>d;\n    cout<<(validPath(n,edges,s,d)?"true":"false");\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static boolean validPath(int n, int[][] edges, int src, int dst) {\n        if(src==dst) return true;\n        List<List<Integer>> adj=new ArrayList<>();\n        for(int i=0;i<n;i++) adj.add(new ArrayList<>());\n        for(int[] e:edges){ adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n        boolean[] vis=new boolean[n];\n        Queue<Integer> q=new LinkedList<>(); q.add(src); vis[src]=true;\n        while(!q.isEmpty()){\n            int u=q.poll(); if(u==dst) return true;\n            for(int v:adj.get(u)) if(!vis[v]){ vis[v]=true; q.add(v); }\n        }\n        return false;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(),e=sc.nextInt(); int[][] edges=new int[e][2];\n        for(int i=0;i<e;i++){ edges[i][0]=sc.nextInt(); edges[i][1]=sc.nextInt(); }\n        System.out.println(validPath(n,edges,sc.nextInt(),sc.nextInt()));\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n=parseInt(lines[0]),e=parseInt(lines[1]);\n    const edges=[];\n    for(let i=0;i<e;i++) edges.push(lines[2+i].split(' ').map(Number));\n    const [s,d]=lines[2+e].split(' ').map(Number);\n    if(s===d){ console.log('true'); return; }\n    const adj=Array.from({length:n},()=>[]);\n    for(let [u,v] of edges){ adj[u].push(v); adj[v].push(u); }\n    const vis=new Array(n).fill(false);\n    const q=[s]; vis[s]=true;\n    while(q.length){\n        const u=q.shift(); if(u===d){ console.log('true'); return; }\n        for(let v of adj[u]) if(!vis[v]){ vis[v]=true; q.push(v); }\n    }\n    console.log('false');\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // GRAPH — MEDIUM
  // ══════════════════════════════════════════
  {
    title: "Number of Islands",
    description: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of \`'1'\`s (land) and \`'0'\`s (water), return the **number of islands**.

An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.

**Example 1:**
\`\`\`
Input:
1 1 1 1 0
1 1 0 1 0
1 1 0 0 0
0 0 0 0 0
Output: 1
\`\`\`

**Example 2:**
\`\`\`
Input:
1 1 0 0 0
1 1 0 0 0
0 0 1 0 0
0 0 0 1 1
Output: 3
\`\`\`

**Constraints:**
- m == grid.length
- n == grid[i].length
- 1 ≤ m, n ≤ 300`,
    difficulty: "medium",
    tags: "graph",
    visibleTestCases: [
      { input: "4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0", output: "1", explanation: "All land connected, one island" },
      { input: "4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1", output: "3", explanation: "Three separate islands" },
      { input: "1 1\n1", output: "1", explanation: "Single cell island" },
    ],
    hiddenTestCases: [
      { input: "2 2\n0 0\n0 0", output: "0" },
      { input: "3 3\n1 0 1\n0 0 0\n1 0 1", output: "4" },
      { input: "3 4\n1 1 0 0\n0 1 0 0\n0 0 0 1", output: "2" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint numIslands(vector<vector<char>>& grid) {\n    // Write your code here\n}\nint main(){\n    int m,n; cin>>m>>n;\n    vector<vector<char>> grid(m,vector<char>(n));\n    for(int i=0;i<m;i++) for(int j=0;j<n;j++){ int v; cin>>v; grid[i][j]='0'+v; }\n    cout<<numIslands(grid);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int numIslands(char[][] grid) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int m=sc.nextInt(),n=sc.nextInt();\n        char[][] grid=new char[m][n];\n        for(int i=0;i<m;i++) for(int j=0;j<n;j++) grid[i][j]=(char)('0'+sc.nextInt());\n        System.out.println(numIslands(grid));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const [m,n]=lines[0].split(' ').map(Number);\n    const grid=[];\n    for(let i=1;i<=m;i++) grid.push(lines[i].split(' '));\n    function numIslands(grid) {\n        // Write your code here\n    }\n    console.log(numIslands(grid));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nvoid dfs(vector<vector<char>>& g, int i, int j){\n    if(i<0||i>=g.size()||j<0||j>=g[0].size()||g[i][j]!='1') return;\n    g[i][j]='0';\n    dfs(g,i+1,j); dfs(g,i-1,j); dfs(g,i,j+1); dfs(g,i,j-1);\n}\nint numIslands(vector<vector<char>>& grid) {\n    int cnt=0;\n    for(int i=0;i<grid.size();i++) for(int j=0;j<grid[0].size();j++) if(grid[i][j]=='1'){ dfs(grid,i,j); cnt++; }\n    return cnt;\n}\nint main(){\n    int m,n; cin>>m>>n;\n    vector<vector<char>> grid(m,vector<char>(n));\n    for(int i=0;i<m;i++) for(int j=0;j<n;j++){ int v; cin>>v; grid[i][j]='0'+v; }\n    cout<<numIslands(grid);\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    static void dfs(char[][] g, int i, int j){\n        if(i<0||i>=g.length||j<0||j>=g[0].length||g[i][j]!='1') return;\n        g[i][j]='0';\n        dfs(g,i+1,j); dfs(g,i-1,j); dfs(g,i,j+1); dfs(g,i,j-1);\n    }\n    public static int numIslands(char[][] grid) {\n        int cnt=0;\n        for(int i=0;i<grid.length;i++) for(int j=0;j<grid[0].length;j++) if(grid[i][j]=='1'){ dfs(grid,i,j); cnt++; }\n        return cnt;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int m=sc.nextInt(),n=sc.nextInt(); char[][] grid=new char[m][n];\n        for(int i=0;i<m;i++) for(int j=0;j<n;j++) grid[i][j]=(char)('0'+sc.nextInt());\n        System.out.println(numIslands(grid));\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const [m,n]=lines[0].split(' ').map(Number);\n    const grid=[];\n    for(let i=1;i<=m;i++) grid.push(lines[i].split(' '));\n    function dfs(g,i,j){\n        if(i<0||i>=g.length||j<0||j>=g[0].length||g[i][j]!=='1') return;\n        g[i][j]='0';\n        dfs(g,i+1,j); dfs(g,i-1,j); dfs(g,i,j+1); dfs(g,i,j-1);\n    }\n    let cnt=0;\n    for(let i=0;i<m;i++) for(let j=0;j<n;j++) if(grid[i][j]==='1'){ dfs(grid,i,j); cnt++; }\n    console.log(cnt);\n});` },
    ],
  },

  {
    title: "Clone Graph",
    description: `Given a reference of a node in a **connected** undirected graph, return a **deep copy** (clone) of the graph.

Each node contains a value (\`int\`) and a list of its neighbors.

**Input format for this problem:** The graph is given as an adjacency list where each line \`i\` contains space-separated neighbors of node \`i+1\` (1-indexed). The first line is the number of nodes.

**Example:**
\`\`\`
Input: 4 nodes, edges: 1-2, 1-4, 2-3, 3-4
Output: Adjacency list of cloned graph (same structure)
\`\`\`

**Constraints:**
- The number of nodes in the graph is in range [0, 100].
- 1 ≤ Node.val ≤ 100
- Node.val is unique for each node.
- There are no repeated edges and no self-loops in the graph.`,
    difficulty: "medium",
    tags: "graph",
    visibleTestCases: [
      { input: "4\n2 4\n1 3\n2 4\n1 3", output: "2 4\n1 3\n2 4\n1 3", explanation: "Graph cloned with same adjacency structure" },
      { input: "1\n", output: "", explanation: "Single node with no neighbors" },
      { input: "2\n2\n1", output: "2\n1", explanation: "Two nodes connected to each other" },
    ],
    hiddenTestCases: [
      { input: "3\n2 3\n1 3\n1 2", output: "2 3\n1 3\n1 2" },
      { input: "4\n2\n1 3\n2 4\n3", output: "2\n1 3\n2 4\n3" },
      { input: "0\n", output: "" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nstruct Node { int val; vector<Node*> neighbors; Node(int v):val(v){} };\nNode* cloneGraph(Node* node) {\n    // Write your code here\n}\nint main(){\n    int n; cin>>n;\n    cin.ignore();\n    if(n==0){ return 0; }\n    vector<Node*> nodes(n+1);\n    for(int i=1;i<=n;i++) nodes[i]=new Node(i);\n    for(int i=1;i<=n;i++){\n        string line; getline(cin,line);\n        if(line.empty()) continue;\n        istringstream ss(line);\n        int v; while(ss>>v) nodes[i]->neighbors.push_back(nodes[v]);\n    }\n    Node* res=cloneGraph(nodes[1]);\n    // BFS to print\n    map<int,vector<int>> adj;\n    queue<Node*> q; set<int> vis;\n    q.push(res); vis.insert(res->val);\n    while(!q.empty()){\n        Node* u=q.front(); q.pop();\n        for(Node* nb:u->neighbors){ adj[u->val].push_back(nb->val); if(!vis.count(nb->val)){ vis.insert(nb->val); q.push(nb); } }\n    }\n    for(int i=1;i<=n;i++){\n        for(int j=0;j<adj[i].size();j++) cout<<adj[i][j]<<(j+1<(int)adj[i].size()?" ":"");\n        cout<<"\\n";\n    }\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    static class Node { int val; List<Node> neighbors; Node(int v){ val=v; neighbors=new ArrayList<>(); } }\n    public static Node cloneGraph(Node node) {\n        // Write your code here\n        return null;\n    }\n    public static void main(String[] args) throws Exception{\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); sc.nextLine();\n        if(n==0) return;\n        Node[] nodes=new Node[n+1];\n        for(int i=1;i<=n;i++) nodes[i]=new Node(i);\n        for(int i=1;i<=n;i++){\n            String line=sc.nextLine().trim();\n            if(line.isEmpty()) continue;\n            for(String s:line.split(" ")) nodes[i].neighbors.add(nodes[Integer.parseInt(s)]);\n        }\n        Node res=cloneGraph(nodes[1]);\n        Map<Integer,List<Integer>> adj=new TreeMap<>();\n        Queue<Node> q=new LinkedList<>(); Set<Integer> vis=new HashSet<>();\n        q.add(res); vis.add(res.val);\n        while(!q.isEmpty()){\n            Node u=q.poll(); adj.putIfAbsent(u.val,new ArrayList<>());\n            for(Node nb:u.neighbors){ adj.get(u.val).add(nb.val); if(!vis.contains(nb.val)){ vis.add(nb.val); q.add(nb); } }\n        }\n        for(int i=1;i<=n;i++){\n            List<Integer> lst=adj.getOrDefault(i,new ArrayList<>());\n            StringBuilder sb=new StringBuilder();\n            for(int j=0;j<lst.size();j++) sb.append(lst.get(j)).append(j+1<lst.size()?" ":"");\n            System.out.println(sb);\n        }\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n=parseInt(lines[0]);\n    if(n===0){ return; }\n    class Node { constructor(v){ this.val=v; this.neighbors=[]; } }\n    const nodes=new Array(n+1);\n    for(let i=1;i<=n;i++) nodes[i]=new Node(i);\n    for(let i=1;i<=n;i++){\n        const line=lines[i]||'';\n        if(line) for(let v of line.split(' ').map(Number)) nodes[i].neighbors.push(nodes[v]);\n    }\n    function cloneGraph(node) {\n        // Write your code here\n    }\n    const res=cloneGraph(nodes[1]);\n    const adj={}; const vis=new Set(); const q=[res]; vis.add(res.val);\n    while(q.length){ const u=q.shift(); adj[u.val]=[]; for(let nb of u.neighbors){ adj[u.val].push(nb.val); if(!vis.has(nb.val)){ vis.add(nb.val); q.push(nb); } } }\n    for(let i=1;i<=n;i++) console.log((adj[i]||[]).join(' '));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nstruct Node { int val; vector<Node*> neighbors; Node(int v):val(v){} };\nunordered_map<Node*,Node*> mp;\nNode* cloneGraph(Node* node) {\n    if(!node) return nullptr;\n    if(mp.count(node)) return mp[node];\n    Node* clone=new Node(node->val);\n    mp[node]=clone;\n    for(Node* nb:node->neighbors) clone->neighbors.push_back(cloneGraph(nb));\n    return clone;\n}\nint main(){\n    int n; cin>>n; cin.ignore();\n    if(n==0) return 0;\n    vector<Node*> nodes(n+1);\n    for(int i=1;i<=n;i++) nodes[i]=new Node(i);\n    for(int i=1;i<=n;i++){ string line; getline(cin,line); if(line.empty()) continue; istringstream ss(line); int v; while(ss>>v) nodes[i]->neighbors.push_back(nodes[v]); }\n    Node* res=cloneGraph(nodes[1]);\n    map<int,vector<int>> adj; queue<Node*> q; set<int> vis;\n    q.push(res); vis.insert(res->val);\n    while(!q.empty()){ Node* u=q.front(); q.pop(); for(Node* nb:u->neighbors){ adj[u->val].push_back(nb->val); if(!vis.count(nb->val)){ vis.insert(nb->val); q.push(nb); } } }\n    for(int i=1;i<=n;i++){ for(int j=0;j<(int)adj[i].size();j++) cout<<adj[i][j]<<(j+1<(int)adj[i].size()?" ":""); cout<<"\\n"; }\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    static class Node { int val; List<Node> neighbors; Node(int v){ val=v; neighbors=new ArrayList<>(); } }\n    static Map<Node,Node> mp=new HashMap<>();\n    public static Node cloneGraph(Node node) {\n        if(node==null) return null;\n        if(mp.containsKey(node)) return mp.get(node);\n        Node clone=new Node(node.val); mp.put(node,clone);\n        for(Node nb:node.neighbors) clone.neighbors.add(cloneGraph(nb));\n        return clone;\n    }\n    public static void main(String[] args) throws Exception{\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); sc.nextLine();\n        if(n==0) return;\n        Node[] nodes=new Node[n+1];\n        for(int i=1;i<=n;i++) nodes[i]=new Node(i);\n        for(int i=1;i<=n;i++){ String line=sc.nextLine().trim(); if(line.isEmpty()) continue; for(String s:line.split(" ")) nodes[i].neighbors.add(nodes[Integer.parseInt(s)]); }\n        Node res=cloneGraph(nodes[1]);\n        Map<Integer,List<Integer>> adj=new TreeMap<>();\n        Queue<Node> q=new LinkedList<>(); Set<Integer> vis=new HashSet<>();\n        q.add(res); vis.add(res.val);\n        while(!q.isEmpty()){ Node u=q.poll(); adj.putIfAbsent(u.val,new ArrayList<>()); for(Node nb:u.neighbors){ adj.get(u.val).add(nb.val); if(!vis.contains(nb.val)){ vis.add(nb.val); q.add(nb); } } }\n        for(int i=1;i<=n;i++){ List<Integer> lst=adj.getOrDefault(i,new ArrayList<>()); StringBuilder sb=new StringBuilder(); for(int j=0;j<lst.size();j++) sb.append(lst.get(j)).append(j+1<lst.size()?" ":""); System.out.println(sb); }\n    }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const n=parseInt(lines[0]);\n    if(n===0) return;\n    class Node { constructor(v){ this.val=v; this.neighbors=[]; } }\n    const nodes=new Array(n+1);\n    for(let i=1;i<=n;i++) nodes[i]=new Node(i);\n    for(let i=1;i<=n;i++){ const line=lines[i]||''; if(line) for(let v of line.split(' ').map(Number)) nodes[i].neighbors.push(nodes[v]); }\n    const mp=new Map();\n    function cloneGraph(node){\n        if(!node) return null;\n        if(mp.has(node)) return mp.get(node);\n        const clone=new Node(node.val); mp.set(node,clone);\n        for(let nb of node.neighbors) clone.neighbors.push(cloneGraph(nb));\n        return clone;\n    }\n    const res=cloneGraph(nodes[1]);\n    const adj={}; const vis=new Set(); const q=[res]; vis.add(res.val);\n    while(q.length){ const u=q.shift(); adj[u.val]=[]; for(let nb of u.neighbors){ adj[u.val].push(nb.val); if(!vis.has(nb.val)){ vis.add(nb.val); q.push(nb); } } }\n    for(let i=1;i<=n;i++) console.log((adj[i]||[]).join(' '));\n});` },
    ],
  },

  // ══════════════════════════════════════════
  // GRAPH — HARD
  // ══════════════════════════════════════════
  {
    title: "Word Ladder",
    description: `A **transformation sequence** from word \`beginWord\` to word \`endWord\` using a dictionary \`wordList\` is a sequence \`beginWord → s1 → s2 → ... → sk\` such that:

- Every adjacent pair of words differs by a single letter.
- Every \`si\` for \`1 ≤ i ≤ k\` is in \`wordList\`. Note that \`beginWord\` does not need to be in \`wordList\`.
- \`sk == endWord\`

Given \`beginWord\`, \`endWord\`, and \`wordList\`, return the **number of words** in the shortest transformation sequence from \`beginWord\` to \`endWord\`, or \`0\` if no such sequence exists.

**Example 1:**
\`\`\`
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
Output: 5
Explanation: hit → hot → dot → dog → cog (5 words)
\`\`\`

**Example 2:**
\`\`\`
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
Output: 0 (endWord not in list)
\`\`\`

**Constraints:**
- 1 ≤ beginWord.length ≤ 10
- endWord.length == beginWord.length
- 1 ≤ wordList.length ≤ 5000`,
    difficulty: "hard",
    tags: "graph",
    visibleTestCases: [
      { input: "hit\ncog\n6\nhot dot dog lot log cog", output: "5", explanation: "hit→hot→dot→dog→cog = 5 words" },
      { input: "hit\ncog\n5\nhot dot dog lot log", output: "0", explanation: "cog not in wordList" },
      { input: "a\nc\n2\na b", output: "0", explanation: "Cannot reach c" },
    ],
    hiddenTestCases: [
      { input: "hot\ndot\n2\nhot dot", output: "2" },
      { input: "red\ntax\n4\nted tex tax tad", output: "4" },
      { input: "lost\nmost\n3\nmist mast most", output: "0" },
    ],
    startCode: [
      { language: "c++", initialCode: `#include<bits/stdc++.h>\nusing namespace std;\nint ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n    // Write your code here\n}\nint main(){\n    string begin,end; cin>>begin>>end;\n    int n; cin>>n;\n    vector<string> wordList(n);\n    for(int i=0;i<n;i++) cin>>wordList[i];\n    cout<<ladderLength(begin,end,wordList);\n}` },
      { language: "java", initialCode: `import java.util.*;\npublic class Main {\n    public static int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        // Write your code here\n        return 0;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        String begin=sc.next(),end=sc.next();\n        int n=sc.nextInt(); List<String> wl=new ArrayList<>();\n        for(int i=0;i<n;i++) wl.add(sc.next());\n        System.out.println(ladderLength(begin,end,wl));\n    }\n}` },
      { language: "javascript", initialCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const beginWord=lines[0], endWord=lines[1];\n    const wordList=lines[3].split(' ');\n    function ladderLength(beginWord, endWord, wordList) {\n        // Write your code here\n    }\n    console.log(ladderLength(beginWord, endWord, wordList));\n});` },
    ],
    referenceSolution: [
      { language: "c++", completeCode: `#include<bits/stdc++.h>\nusing namespace std;\nint ladderLength(string begin, string end, vector<string>& wl) {\n    unordered_set<string> words(wl.begin(),wl.end());\n    if(!words.count(end)) return 0;\n    queue<pair<string,int>> q; q.push({begin,1});\n    unordered_set<string> vis; vis.insert(begin);\n    while(!q.empty()){\n        auto [w,d]=q.front(); q.pop();\n        if(w==end) return d;\n        for(int i=0;i<w.size();i++) for(char c='a';c<='z';c++){\n            string nw=w; nw[i]=c;\n            if(words.count(nw)&&!vis.count(nw)){ vis.insert(nw); q.push({nw,d+1}); }\n        }\n    }\n    return 0;\n}\nint main(){\n    string begin,end; cin>>begin>>end;\n    int n; cin>>n; vector<string> wl(n);\n    for(int i=0;i<n;i++) cin>>wl[i];\n    cout<<ladderLength(begin,end,wl);\n}` },
      { language: "java", completeCode: `import java.util.*;\npublic class Main {\n    public static int ladderLength(String begin, String end, List<String> wl) {\n        Set<String> words=new HashSet<>(wl);\n        if(!words.contains(end)) return 0;\n        Queue<String> q=new LinkedList<>(); q.add(begin);\n        Set<String> vis=new HashSet<>(); vis.add(begin);\n        int d=1;\n        while(!q.isEmpty()){\n            int sz=q.size(); d++;\n            for(int i=0;i<sz;i++){\n                String w=q.poll();\n                char[] arr=w.toCharArray();\n                for(int j=0;j<arr.length;j++){\n                    char orig=arr[j];\n                    for(char c='a';c<='z';c++){\n                        arr[j]=c; String nw=new String(arr);\n                        if(nw.equals(end)) return d;\n                        if(words.contains(nw)&&!vis.contains(nw)){ vis.add(nw); q.add(nw); }\n                    }\n                    arr[j]=orig;\n                }\n            }\n        }\n        return 0;\n    }\n    public static void main(String[] args){ Scanner sc=new Scanner(System.in); String b=sc.next(),e=sc.next(); int n=sc.nextInt(); List<String> wl=new ArrayList<>(); for(int i=0;i<n;i++) wl.add(sc.next()); System.out.println(ladderLength(b,e,wl)); }\n}` },
      { language: "javascript", completeCode: `const readline = require('readline');\nconst rl = readline.createInterface({ input: process.stdin });\nlet lines = [];\nrl.on('line', l => lines.push(l.trim()));\nrl.on('close', () => {\n    const begin=lines[0],end=lines[1];\n    const words=new Set(lines[3].split(' '));\n    if(!words.has(end)){ console.log(0); return; }\n    const q=[[begin,1]], vis=new Set([begin]);\n    while(q.length){\n        const [w,d]=q.shift();\n        if(w===end){ console.log(d); return; }\n        for(let i=0;i<w.length;i++) for(let c=97;c<=122;c++){\n            const nw=w.slice(0,i)+String.fromCharCode(c)+w.slice(i+1);\n            if(words.has(nw)&&!vis.has(nw)){ vis.add(nw); q.push([nw,d+1]); }\n        }\n    }\n    console.log(0);\n});` },
    ],
  },

];

// ─────────────────────────────────────────────
// SEED FUNCTION
// ─────────────────────────────────────────────
async function seed() {
  try {
    await mongoose.connect(process.env.DB_CONNECT_STRING);
    console.log('✅ Connected to MongoDB');

    // Find or use first admin user as problemCreator
    const admin = await User.findOne({ role: 'admin' });
    if (!admin) {
      console.error('❌ No admin user found. Please create an admin user first via /user/admin/register');
      process.exit(1);
    }
    console.log(`📌 Using admin: ${admin.emailId} as problem creator`);

    let inserted = 0, skipped = 0;

    for (const p of problems) {
      const exists = await Problem.findOne({ title: p.title });
      if (exists) {
        console.log(`⏭️  Skipping (already exists): ${p.title}`);
        skipped++;
        continue;
      }
      await Problem.create({ ...p, problemCreator: admin._id });
      console.log(`✅ Inserted: ${p.title}`);
      inserted++;
    }

    console.log(`\n🎉 Done! Inserted: ${inserted}, Skipped: ${skipped}`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
