// The review queue. New cards go at the END of this array.
// Keep each `id` unique and never change an existing one: progress is saved by id.
// Fields: id, deck, added (YYYY-MM-DD), q (question), a (answer), code (optional, shown on the back).
window.CARDS = [
  // ---------- Big O ----------
  {
    id: "bigo-add-vs-multiply",
    deck: "Big O",
    added: "2026-12-28",
    q: "Two different lists, n orders and m users. When is it O(n + m), and when is it O(n × m)?",
    a: "Loops one AFTER the other → add: O(n + m).\nA loop INSIDE a loop → multiply: O(n × m).\nWith 5,000 orders and 1,000 users: 6,000 steps vs 5,000,000 steps.",
    code: "// O(n + m)\nfor (const u of users) byId.set(u.id, u);\nfor (const o of orders) byId.get(o.userId);\n\n// O(n × m)\nfor (const o of orders) users.find(u => u.id === o.userId);",
    more: "Ask: does the second loop run ONCE in total, or once FOR EVERY item of the first loop?\nOnce in total → the costs add. Once per item → they multiply.\nA common mistake is writing O(n²) when the two lists are different: it's O(n × m). It only becomes O(n²) when both loops go over the same list.",
    link: { url: "https://en.wikipedia.org/wiki/Big_O_notation", label: "Wikipedia: Big O notation" }
  },
  {
    id: "bigo-find-vs-map",
    deck: "Big O",
    added: "2026-12-28",
    q: "Why is `users.find(...)` inside a loop slow, and what's the fix?",
    a: "`find` scans the whole array every time: O(m) per lookup, O(n × m) in the loop.\nFix: build a Map once (O(m)), then each `map.get` is O(1). Total O(n + m).",
    more: "`find`, `filter`, `includes` and `indexOf` are all hidden loops. Each one walks the array from the start.\nInside another loop, that hidden loop runs once per outer item. Building a Map first costs one pass, and then every lookup jumps straight to the answer.\nIn an interview, say it out loud: \"find is O(m), so I'll index by id first.\"",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map", label: "MDN: Map" }
  },
  {
    id: "bigo-drop-constants",
    deck: "Big O",
    added: "2026-12-28",
    q: "What's the difference between O(2n), O(n²) and O(2ⁿ)?",
    a: "O(2n) = two passes = n + n. Big O drops the 2, so it's O(n).\nO(n²) = n × n, a loop inside a loop. Never dropped.\nO(2ⁿ) = 2 multiplied by itself n times (brute force over every combination). Far worse.\nn = 1,000: 2n = 2,000; n² = 1,000,000.",
    more: "Big O describes how the work GROWS as n grows, not the exact number of steps. Doubling n doubles 2n, the same as it doubles n, so the constant 2 doesn't change the growth.\nn² is different: doubling n multiplies the work by 4.\n2ⁿ is worse still: adding just ONE item doubles the work.",
    link: { url: "https://en.wikipedia.org/wiki/Big_O_notation", label: "Wikipedia: Big O notation" }
  },
  {
    id: "bigo-halving",
    deck: "Big O",
    added: "2026-12-28",
    q: "`i += 2` vs `n = n / 2` in a loop: which is O(n), which is O(log n)?",
    a: "Counter moves up by a fixed step (i++, i += 2, even stopping at n / 2) → O(n).\nWhat's left is cut in HALF every round → O(log n).\nn = 1,000: n / 2 = 500 steps vs about 10 rounds.",
    code: "for (let i = 0; i < n; i += 2) {}      // O(n)\nwhile (n > 1) n = Math.floor(n / 2);   // O(log n)",
    more: "The test: what changes each round, the counter or what's left?\nAdding a fixed amount to a counter (even a big step) still takes a number of rounds proportional to n.\nCutting what's left in half means the number of rounds is how many times you can halve n, which is log₂ n. That grows very slowly: about 20 for a million, about 30 for a billion.",
    link: { url: "https://en.wikipedia.org/wiki/Binary_search_algorithm", label: "Wikipedia: Binary search algorithm" }
  },
  {
    id: "bigo-binary-not-n-over-2",
    deck: "Big O",
    added: "2026-12-28",
    q: "Is binary search O(n / 2)?",
    a: "No. It halves once PER ROUND, again and again: n → n/2 → n/4 → … → 1.\nThe work is HOW MANY TIMES you can halve until 1 is left = log n.\n1,000 → about 10 rounds. 1,000,000 → about 20.",
    more: "n / 2 would mean checking half the items one by one. Binary search never does that: it checks ONE item (the middle) per round and throws away half of what's left.\nSo the work is the number of rounds: n → n/2 → n/4 → … → 1, which is log₂ n.\nIt only works on SORTED data, because that's what tells you which half to throw away.",
    link: { url: "https://en.wikipedia.org/wiki/Binary_search_algorithm", label: "Wikipedia: Binary search algorithm" }
  },
  {
    id: "bigo-sort",
    deck: "Big O",
    added: "2026-12-28",
    q: "What's the Big O of `arr.sort(...)` followed by one loop over arr?",
    a: "sort is O(n log n) even though you can't see a loop. The loop after it is O(n).\nSide by side → add: n log n + n → keep the biggest → O(n log n).\nIf the loop is over a DIFFERENT list (m items): O(n log n + m).",
    more: "Built-in methods have a cost even when you can't see a loop. Know these: sort O(n log n); includes / indexOf / find / filter / map O(n); Map.get / Set.has O(1); push / pop O(1); shift / unshift O(n).\nWhen steps happen one after another, add them, then keep only the biggest term.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort", label: "MDN: Array.prototype.sort()" }
  },
  {
    id: "bigo-stack-amortized",
    deck: "Big O",
    added: "2026-12-28",
    q: "A `while` that pops from a stack, inside a `for` over n items: why is it O(n), not O(n²)?",
    a: "Count the total over the whole run, not per round. Each item is pushed once and popped at most once → at most 2n operations → O(n).\nOne round can pop a lot, but then other rounds pop nothing.",
    more: "This is called amortized analysis: count the TOTAL work over the whole run instead of the worst single round.\nGive every item 2 \"coins\": one to be pushed, one to be popped. Nothing can be popped twice, so the whole run costs at most 2n coins, however the pops are spread out.\nThe same argument shows why array push is O(1) on average, even though the array sometimes has to grow.",
    link: { url: "https://en.wikipedia.org/wiki/Amortized_analysis", label: "Wikipedia: Amortized analysis" }
  },
  {
    id: "bigo-space",
    deck: "Big O",
    added: "2026-12-28",
    q: "How do you work out space complexity?",
    a: "Count only the NEW memory your code creates. The input doesn't count.\nMap of m users → O(m). `orders.map(...)` returns a new array → O(n). A running sum or a loop variable → O(1).",
    more: "List what your code creates: new arrays, Maps, Sets, strings, and the recursion depth (every call waiting on the stack takes memory too).\nA few variables that don't grow with n are O(1).\nThere's often a trade: using O(n) extra memory (like a Map) to bring the time down from O(n²) to O(n). Interviewers like hearing you say that trade out loud.",
    link: { url: "https://en.wikipedia.org/wiki/Space_complexity", label: "Wikipedia: Space complexity" }
  },

  // ---------- Stacks ----------
  {
    id: "stack-basics",
    deck: "Stacks",
    added: "2026-12-28",
    q: "What is a stack, and which array methods do you use for one in JS?",
    a: "Last in, first out (LIFO), like a pile of plates or Ctrl+Z.\npush(x) adds to the end, pop() removes and returns the last item. Both O(1).\nPeek = arr[arr.length - 1].\nshift() works on the FRONT: O(n), and that makes it a queue, not a stack.",
    more: "Think of a stack as a pile where you can only touch the top.\nWhen to reach for one: matching brackets, undo history, walking back through something (DFS), and \"the next bigger / smaller item\" problems.\nA queue is first in, first out (like a line at a shop). In JS, `shift` on a big array is slow because every item moves down one position.",
    link: { url: "https://en.wikipedia.org/wiki/Stack_(abstract_data_type)", label: "Wikipedia: Stack (abstract data type)" }
  },
  {
    id: "stack-monotonic-template",
    deck: "Stacks",
    added: "2026-12-28",
    q: "Write the monotonic stack template for 'next greater element'.",
    a: "The stack holds INDEXES of items still waiting for their answer. When a bigger value arrives, pop and record. Then push the current index. Leftovers keep the default.",
    code: "for (let i = 0; i < nums.length; i++) {\n  while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {\n    const j = stack.pop()!;\n    ans[j] = nums[i];   // or i - j, or i\n  }\n  stack.push(i);\n}",
    more: "\"Monotonic\" means the values the stack points to only ever go DOWN from bottom to top (for next greater). A new item pops everything smaller than itself, because it's the answer for all of them.\nEach index is pushed once and popped at most once, so the whole thing is O(n).\nFor \"next smaller\", flip the comparison to >.",
    link: { url: "https://leetcode.com/problems/daily-temperatures/", label: "LeetCode: Daily Temperatures" }
  },
  {
    id: "stack-strict-vs-equal",
    deck: "Stacks",
    added: "2026-12-28",
    q: "In the monotonic stack, `<` or `<=`, and why push indexes?",
    a: "For 'strictly bigger', pop only on `<`, so equal values keep waiting ([5, 5, 5] → no answers).\nPush indexes, not values: from an index you can read the value AND compute a distance (i - j).",
    more: "Ask what the problem means by \"greater\". Strictly greater → pop on <. \"Greater or equal\" → pop on <=.\nPushing values instead of indexes is the classic mistake: you lose the position, so you can't compute \"how many days until\".\nIf you need both, push the index and read nums[index] when you need the value.",
    link: { url: "https://leetcode.com/problems/next-greater-element-i/", label: "LeetCode: Next Greater Element I" }
  },

  // ---------- Problems ----------
  {
    id: "lc739-days-until-busier",
    deck: "Problems",
    added: "2026-12-28",
    q: "Days until a busier day (LeetCode 739, Daily Temperatures): key idea and Big O?",
    a: "Stack of days still waiting for a busier day. When today is busier than the top, pop it and write today - day. Push today.\nTime O(n), space O(n).",
    code: "[30, 32, 31, 29, 35, 33] → [1, 3, 2, 1, 0, 0]",
    more: "Trace [30, 32, 31, 29, 35, 33]: day 0 (30) waits. Day 1 (32) is busier: pop day 0, answer 1 − 0 = 1. Day 2 (31) and day 3 (29) wait. Day 4 (35) pops day 3 (1), day 2 (2) and day 1 (3). Day 5 (33) waits. Days left on the stack keep 0.\nBrute force checks every later day for every day: O(n²).",
    link: { url: "https://leetcode.com/problems/daily-temperatures/", label: "LeetCode: Daily Temperatures" }
  },
  {
    id: "lc496-next-greater",
    deck: "Problems",
    added: "2026-12-28",
    q: "Next Greater Element I (LeetCode 496): key idea and Big O?",
    a: "Walk nums2 with the monotonic stack. When a bigger number arrives, pop and record map.set(popped, current). Then answer each x in nums1 with map.get(x) ?? -1.\nO(n) instead of the O(n²) double loop.",
    more: "nums1 is a subset of nums2, so solve it for every number in nums2 first, then just look up the ones nums1 asks about.\nThe Map is the bridge: the stack produces the answers in nums2 order, and nums1 needs them in its own order.\nThe numbers are unique, so a value works as the Map key.",
    link: { url: "https://leetcode.com/problems/next-greater-element-i/", label: "LeetCode: Next Greater Element I" }
  },
  {
    id: "lc1-two-sum",
    deck: "Problems",
    added: "2026-12-28",
    q: "Two Sum (LeetCode 1): key idea and Big O?",
    a: "Map of numbers seen so far: value → index. For each num, check whether target − num is already in the Map. If yes, done. If not, store num.\nCheck BEFORE storing, so you don't use the same element twice.\nO(n) vs the O(n²) check-every-pair version.",
    more: "For each number, the partner you need is exactly target − num, so it's one Map lookup instead of a search.\nStoring BEFORE checking breaks on input like [3] with target 6: 3 would find itself.\nReturn the stored index and the current index. The stored one is always the smaller.",
    link: { url: "https://leetcode.com/problems/two-sum/", label: "LeetCode: Two Sum" }
  },
  {
    id: "lc88-merge-sorted",
    deck: "Problems",
    added: "2026-12-28",
    q: "Merge Sorted Array (LeetCode 88): key idea and Big O?",
    a: "Fill `a` from the BACK. Pointers at a's last real number (m - 1), b's last number (n - 1), and the last slot (m + n - 1). Write the bigger one into the slot and move left. Stop when b runs out.\nFilling from the front overwrites a's numbers.\nO(m + n), no copy.",
    more: "Why the back? `a` has empty slots at its END. Filling from the back writes into slots that are either empty or already used, so you never overwrite a number you still need.\nIf `a` runs out first, copy what's left of `b`. If `b` runs out first, you're done: a's remaining numbers are already in place.",
    link: { url: "https://leetcode.com/problems/merge-sorted-array/", label: "LeetCode: Merge Sorted Array" }
  },
  {
    id: "lc215-kth-largest",
    deck: "Problems",
    added: "2026-12-28",
    q: "Kth Largest Element (LeetCode 215): simple answer and the trap?",
    a: "Sort descending, return index k − 1. O(n log n).\nTrap: plain .sort() sorts numbers as TEXT ([10, 9, 1] → [1, 10, 9]). Always pass a comparator.\nMention a heap as the faster idea.",
    code: "nums.sort((a, b) => b - a)[k - 1]",
    more: "Without a comparator, sort converts the numbers to strings and compares them like words: \"10\" comes before \"9\" because \"1\" < \"9\".\nThe faster idea: keep a min-heap of size k. Each new number bigger than the heap's smallest replaces it. At the end, the top of the heap is the answer: O(n log k).\nQuickselect is O(n) on average.",
    link: { url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", label: "LeetCode: Kth Largest Element in an Array" }
  },
  {
    id: "lc162-find-peak",
    deck: "Problems",
    added: "2026-12-28",
    q: "Find Peak Element (LeetCode 162), O(log n): what do you compare at mid?",
    a: "There's no target: you walk UPHILL. Compare nums[mid] with nums[mid + 1].\nRight neighbour bigger → peak is on the right: lo = mid + 1.\nOtherwise → peak at mid or left: hi = mid.\nStop when lo === hi. The edges count as minus infinity, so climbing always reaches a peak.",
    code: "let lo = 0, hi = nums.length - 1;\nwhile (lo < hi) {\n  const mid = Math.floor((lo + hi) / 2);\n  if (nums[mid] < nums[mid + 1]) lo = mid + 1;\n  else hi = mid;\n}\nreturn lo;",
    more: "Why it works: if nums[mid] < nums[mid + 1], you're on an upward slope going right. Keep climbing right and you must eventually hit a peak, because past the last item counts as minus infinity.\nOtherwise mid itself might be the peak, so keep it: hi = mid, not mid − 1.\nlo < hi (not <=) makes the loop stop on the answer.",
    link: { url: "https://leetcode.com/problems/find-peak-element/", label: "LeetCode: Find Peak Element" }
  },

  // ---------- JavaScript / Node ----------
  {
    id: "node-event-loop",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "Explain the Node.js event loop in 30 seconds.",
    a: "Node runs JS on one thread. Slow work (DB, files, network, timers) is handed off, so Node doesn't wait. When it finishes, its callback goes into a queue. The event loop runs the next queued callback whenever the call stack is empty.\nPromise callbacks (microtasks) run right after the current code. Timers and I/O (macrotasks) run after that.",
    more: "Picture a single cook (the JS thread) and a timer, an oven and a delivery person working in the background. The cook never waits by the oven: they take the next order, and when the oven beeps, that job joins the queue.\nOne slow synchronous job stops the cook, and every other order waits. That's \"blocking the event loop\".",
    link: { url: "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick", label: "Node.js docs: The event loop, timers and process.nextTick()" }
  },
  {
    id: "node-what-prints",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "What does this print?",
    a: "A D C B.\nNormal code first (A, D), then microtasks (the promise → C), then macrotasks (the timer → B). setTimeout(…, 0) means 'after everything already waiting', not 'now'.",
    qcode: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');",
    more: "Step by step: A prints. setTimeout schedules B as a macrotask. The promise schedules C as a microtask. D prints. The current code is finished, so ALL microtasks run (C). Only then does the next macrotask run (B).\nCode after `await` counts as a microtask too.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide", label: "MDN: Using microtasks" }
  },
  {
    id: "node-nexttick",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "In Node, what order do these print in?",
    qcode: "console.log('1');\nsetTimeout(() => console.log('timeout'), 0);\nPromise.resolve().then(() => console.log('promise'));\nprocess.nextTick(() => console.log('nextTick'));\nconsole.log('2');",
    a: "1, 2, nextTick, promise, timeout.\nNormal code → process.nextTick → promise .then (and code after await) → setTimeout / I/O.",
    more: "All of these run on the same main thread. The difference is only WHICH QUEUE they wait in, and the event loop empties the queues in that order.\nprocess.nextTick is Node-only. Its queue is emptied before the promise queue, every time the current operation finishes.\n(In an ES module the top level itself runs as a promise job, so there the promise can print before nextTick. The order above is for a normal CommonJS script.) Its queue is emptied before the promise queue, every time the current operation finishes.\nIf nextTick callbacks keep scheduling more nextTicks, nothing else ever runs: it can starve I/O.\nIn app code, prefer queueMicrotask or a promise.",
    link: { url: "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick", label: "Node.js docs: The event loop, timers and process.nextTick()" }
  },
  {
    id: "node-blocking",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "What happens if you block the event loop, and how do you fix it?",
    a: "Every other request waits, because there's only one JS thread. Examples: a huge synchronous loop, or JSON.parse on a giant payload.\nFix: move CPU-heavy work to a worker thread or a background job.",
    more: "Signs of a blocked loop: every request gets slow at the same moment, and timers fire late.\nTypical causes: sync functions like readFileSync or crypto.pbkdf2Sync in a request handler, a regex that backtracks badly, or sorting or parsing something huge.\nFixes: the async version of the function, worker_threads for CPU work, or splitting the work into chunks.",
    link: { url: "https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop", label: "Node.js docs: Don't block the event loop" }
  },
  {
    id: "node-single-thread",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "Is Node single-threaded?",
    a: "Yes for your code, no for Node as a whole.\nYour JavaScript runs on one thread. Under the hood, Node (libuv) uses a thread pool for things like file I/O, DNS and crypto.",
    more: "A good interview answer: \"My JavaScript runs on one main thread, so I never need locks between my own callbacks. But Node isn't only one thread: libuv runs file system work, DNS and some crypto on a thread pool (4 threads by default), and I can start more with worker_threads.\"",
    link: { url: "https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop", label: "Node.js docs: Don't block the event loop" }
  },
  {
    id: "js-vs-react",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "What's the difference between JavaScript and React?",
    a: "JavaScript is the programming language. React is a UI library written in JavaScript: you build the UI from components, and React updates the DOM when state changes.",
    more: "Other things that come up next to it: TypeScript adds types to JavaScript and compiles to plain JS. Node runs JavaScript outside the browser. Next.js is a framework built on React.\nReact's core idea: the UI is a function of state. You change the state, and React works out which DOM updates are needed.",
    link: { url: "https://react.dev/learn", label: "React docs: Quick start" }
  },

  // ---------- Interview ----------
  {
    id: "habit-live-coding",
    deck: "Interview",
    added: "2026-12-28",
    q: "Live coding: what do you do before typing any code?",
    a: "1. Restate the problem in one sentence.\n2. Trace example 1 by hand.\n3. Say the brute force and its Big O.\n4. Say the better idea and its Big O.\n5. Check the edge cases: empty, one element, all equal, big input.\nIf stuck, think out loud rather than going silent.",
    more: "Interviewers grade how you think, not just the final code. Silence gives them nothing to grade.\nIf you're stuck: say what you know, try a tiny example by hand, or write the brute force first and improve it.\nAfter coding, test out loud: run through example 1 line by line, then one edge case."
  },
  {
    id: "puzzle-pirates",
    deck: "Interview",
    added: "2026-12-28",
    q: "Five pirates split 100 coins; the proposal passes if at least half agree. What does the most senior pirate propose?",
    a: "98, 0, 1, 0, 1 (most senior first). Work backwards from 1 pirate, then 2, then 3: the senior pirate buys the votes of the pirates who would get nothing in the next round, with 1 coin each.",
    more: "Work backwards. With 2 pirates, the senior one keeps all 100 (their own vote is half). With 3, the senior offers 1 coin to the pirate who'd get 0 in the 2-pirate case. That's enough to win, keeping 99. Keep going: each senior pirate buys just enough votes from the pirates who'd get nothing in the next round.\nThe lesson for interviews: solve the tiny case first, then build up.",
    link: { url: "https://en.wikipedia.org/wiki/Pirate_game", label: "Wikipedia: Pirate game" }
  },

  // ---------- Linked lists ----------
  {
    id: "ll-vs-array",
    deck: "Linked lists",
    added: "2026-12-29",
    q: "Linked list vs array: what's fast and what's slow in each?",
    a: "Array: reading by index is O(1). Inserting or deleting in the middle is O(n), because everything after it shifts.\nLinked list: reaching position i is O(n), because you walk from the head. Inserting or deleting is O(1) once you're at the node.",
    code: "type ListNode = { val: number; next: ListNode | null };",
    more: "Arrays keep items side by side in memory, so the computer can jump straight to position i. A linked list's nodes can be anywhere, and each one only knows the next.\nIn JS you rarely build linked lists for real work, but interviews love them because pointer handling shows how carefully you think.\nA doubly linked list also has `prev`, so you can walk backwards.",
    link: { url: "https://en.wikipedia.org/wiki/Linked_list", label: "Wikipedia: Linked list" }
  },
  {
    id: "ll-reverse",
    deck: "Linked lists",
    added: "2026-12-29",
    q: "Reverse a singly linked list: key idea and Big O?",
    a: "One pass with three pointers: prev, curr and next. Save curr.next, point curr.next back at prev, then move prev and curr one step forward. At the end, prev is the new head.\nO(n) time, O(1) space.",
    code: "let prev = null, curr = head;\nwhile (curr) {\n  const next = curr.next;\n  curr.next = prev;\n  prev = curr;\n  curr = next;\n}\nreturn prev;",
    more: "Draw 1 → 2 → 3 → null on paper and move the arrows one at a time.\nThe classic bug: setting curr.next = prev before saving next. Then you've lost the rest of the list.\nCheck the edge cases: an empty list (head is null) and one node. The loop handles both.",
    link: { url: "https://leetcode.com/problems/reverse-linked-list/", label: "LeetCode: Reverse Linked List" }
  },
  {
    id: "ll-cycle",
    deck: "Linked lists",
    added: "2026-12-29",
    q: "Detect a cycle in a linked list using O(1) extra space?",
    a: "Fast and slow pointers (Floyd's algorithm): slow moves 1 step, fast moves 2. If they ever meet, there's a cycle. If fast reaches null, there isn't.\nO(n) time, O(1) space. A Set of visited nodes also works, but costs O(n) space.",
    code: "let slow = head, fast = head;\nwhile (fast && fast.next) {\n  slow = slow.next;\n  fast = fast.next.next;\n  if (slow === fast) return true;\n}\nreturn false;",
    more: "Why must they meet? Once both pointers are inside the loop, fast gains one step on slow every round, so the gap shrinks by 1 until it's 0. It can't jump over.\nChecking `fast && fast.next` stops a crash at the end of a list without a cycle.\nThis is also how you find a duplicate in some array problems (Find the Duplicate Number).",
    link: { url: "https://en.wikipedia.org/wiki/Cycle_detection", label: "Wikipedia: Cycle detection" }
  },
  {
    id: "ll-middle",
    deck: "Linked lists",
    added: "2026-12-29",
    q: "Find the middle node of a linked list in one pass?",
    a: "Fast and slow pointers again. Fast moves 2 steps for every 1 of slow, so when fast reaches the end, slow is halfway.\nWith an even length, `while (fast && fast.next)` stops on the second of the two middle nodes.",
    more: "The same idea works for \"the node k from the end\": move one pointer k steps ahead first, then move both together. When the front one reaches the end, the back one is k from the end.\nThis avoids two passes (one to count, one to walk to the middle), though two passes are still O(n).",
    link: { url: "https://leetcode.com/problems/middle-of-the-linked-list/", label: "LeetCode: Middle of the Linked List" }
  },

  // ---------- Trees ----------
  {
    id: "tree-bfs-dfs",
    deck: "Trees",
    added: "2026-12-29",
    q: "BFS vs DFS: which data structure does each use, and when do you pick which?",
    a: "BFS (breadth-first) uses a QUEUE and goes level by level. Use it for level order, or the shortest path when every edge counts the same.\nDFS (depth-first) uses a STACK or recursion and goes deep first. Use it for paths, depth, or checking every branch.\nBoth visit each node once: O(n).",
    more: "BFS needs a queue: take from the front, add children to the back. In JS, avoid `shift()` on big queues (it's O(n)). Use an index that moves forward instead.\nDFS with recursion is shortest to write. Rewrite it with an explicit stack if the tree could be very deep.\nIn a graph, BFS finds the fewest-edges path. DFS doesn't.",
    link: { url: "https://en.wikipedia.org/wiki/Breadth-first_search", label: "Wikipedia: Breadth-first search" }
  },
  {
    id: "tree-bst-rule",
    deck: "Trees",
    added: "2026-12-29",
    q: "What's the rule of a binary search tree, and when is search NOT O(log n)?",
    a: "Everything in the left subtree is smaller than the node, and everything in the right subtree is bigger.\nEach step throws away half the tree → O(log n) when it's balanced.\nInsert already-sorted data and the tree becomes a straight line → O(n).",
    more: "The rule applies to the WHOLE subtree, not just the direct children. A common bug in \"validate a BST\" is checking only node.left < node < node.right. Pass down a min and max range instead.\nBalanced trees (red-black, AVL) rebalance themselves to stay O(log n). That's what sorted maps use in other languages.",
    link: { url: "https://en.wikipedia.org/wiki/Binary_search_tree", label: "Wikipedia: Binary search tree" }
  },
  {
    id: "tree-max-depth",
    deck: "Trees",
    added: "2026-12-29",
    q: "Max depth of a binary tree, recursively: code and Big O?",
    a: "An empty node has depth 0. Otherwise it's 1 + the deeper of the two subtrees.\nO(n) time. O(h) space for the call stack, where h is the tree's height.",
    code: "const maxDepth = (node: TreeNode | null): number =>\n  node ? 1 + Math.max(maxDepth(node.left), maxDepth(node.right)) : 0;",
    more: "Most tree recursion has this shape: handle null (the base case), ask both children for their answer, then combine them with the current node.\nThe same shape solves: count the nodes (1 + left + right), sum the values, check whether two trees are the same, and invert a tree.\nThe call stack is as deep as the tree is tall, so a very unbalanced tree uses O(n) stack.",
    link: { url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", label: "LeetCode: Maximum Depth of Binary Tree" }
  },
  {
    id: "tree-traversal-orders",
    deck: "Trees",
    added: "2026-12-29",
    q: "Pre-order, in-order, post-order: what's the difference?",
    a: "When you visit the node compared with its children:\nPre-order: node, left, right.\nIn-order: left, node, right.\nPost-order: left, right, node.\nIn-order on a binary search tree gives the values in sorted order.",
    more: "Memory trick: the name says where the NODE goes. PRE = before its children, IN = between them, POST = after them.\nPre-order is useful for copying a tree. Post-order is useful for deleting or measuring one (you need the children's answers first). In-order on a BST gives sorted output.\nLevel-order is BFS.",
    link: { url: "https://en.wikipedia.org/wiki/Tree_traversal", label: "Wikipedia: Tree traversal" }
  },
  {
    id: "graph-visited-set",
    deck: "Trees",
    added: "2026-12-29",
    q: "Traversing a graph instead of a tree: what extra thing do you need?",
    a: "A `visited` Set. A graph can have cycles, and several paths to the same node. Without it you loop forever or repeat work.\nTime O(V + E): every vertex and edge once.",
    more: "Mark a node visited when you ADD it to the queue or stack, not when you take it out. Otherwise the same node can be added many times.\nGraphs are often given as an adjacency list: a Map from each node to its neighbours.\nV = vertices (nodes), E = edges (links).",
    link: { url: "https://en.wikipedia.org/wiki/Depth-first_search", label: "Wikipedia: Depth-first search" }
  },

  // ---------- Hash maps ----------
  {
    id: "hash-why-o1",
    deck: "Hash maps",
    added: "2026-12-29",
    q: "Why is a Map (hash table) lookup O(1) on average?",
    a: "A hash function turns the key into an array position (a bucket), so the lookup jumps straight there instead of searching.\nAverage O(1). Worst case O(n), if many keys land in the same bucket, which a good hash function makes rare.",
    more: "Steps for map.get(key): hash the key into a number, turn that into a bucket position (e.g. hash % bucketCount), jump there, compare the few keys in that bucket.\nComputing the hash of a long string takes time proportional to its length. People still call the lookup O(1), meaning it doesn't depend on how many items are in the map.",
    link: { url: "https://en.wikipedia.org/wiki/Hash_table", label: "Wikipedia: Hash table" }
  },
  {
    id: "hash-collisions",
    deck: "Hash maps",
    added: "2026-12-29",
    q: "What's a hash collision, and how is it handled?",
    a: "Two different keys land in the same bucket.\nChaining: each bucket holds a short list. Open addressing: try the next free slot.\nWhen the table gets too full, it grows and rehashes, so buckets stay short.",
    more: "Collisions are normal, not a bug. With more keys than buckets, some must share.\nLoad factor = items ÷ buckets. When it passes a limit (often around 0.75), the table doubles its buckets and moves every key. That move is O(n), but it's rare, so inserts are still O(1) on average.\nA poor hash that sends everything to one bucket turns lookups into O(n).",
    link: { url: "https://en.wikipedia.org/wiki/Hash_table", label: "Wikipedia: Hash table" }
  },
  {
    id: "hash-map-vs-object",
    deck: "Hash maps",
    added: "2026-12-29",
    q: "In JS, should a lookup table be a Map or a plain object?",
    a: "Usually a Map. Keys keep their type (the number 1 and the string \"1\" are different), it has .size, it keeps insertion order, and there are no inherited keys like `toString`.\nObject keys always become strings. That's also why `for...in` gives you string indexes.",
    more: "Bug example: `const count = {}; count[1] = 'a'; count['1']` → 'a', because 1 and '1' are the same key in an object. A Map keeps them separate.\nObjects are still fine for fixed records like { id, name }. Use a Map when the keys come from data.\nA Map is iterable directly: `for (const [key, value] of map)`.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map", label: "MDN: Map (see \"Objects vs. Maps\")" }
  },

  // ---------- Problems: array and string patterns ----------
  {
    id: "pattern-two-pointers",
    deck: "Problems",
    added: "2026-12-29",
    q: "Two pointers: when do you use it? Example: is a string a palindrome?",
    a: "One pointer at each end, moving inward. Use it on sorted arrays (find a pair with a given sum) and for checks from both ends (palindromes).\nO(n) time, O(1) space.",
    code: "let l = 0, r = s.length - 1;\nwhile (l < r) {\n  if (s[l] !== s[r]) return false;\n  l++;\n  r--;\n}\nreturn true;",
    more: "Pair sum in a SORTED array: pointers at both ends. Sum too small → move left up. Too big → move right down. Equal → found it.\nThat works because sorting tells you which way to move. On unsorted data, use a Map instead (Two Sum).\nFor a real palindrome check, you may need to lowercase and skip anything that isn't a letter or digit first.",
    link: { url: "https://leetcode.com/problems/valid-palindrome/", label: "LeetCode: Valid Palindrome" }
  },
  {
    id: "pattern-sliding-window",
    deck: "Problems",
    added: "2026-12-29",
    q: "Sliding window: longest substring without repeating characters. Key idea and Big O?",
    a: "Keep a window from left to right. Move right one step each round. When a character repeats inside the window, move left to just past its earlier copy. A Map remembers each character's last index.\nO(n): each pointer only moves forward.",
    code: "const last = new Map<string, number>();\nlet left = 0, best = 0;\nfor (let right = 0; right < s.length; right++) {\n  const prev = last.get(s[right]);\n  if (prev !== undefined && prev >= left) left = prev + 1;\n  last.set(s[right], right);\n  best = Math.max(best, right - left + 1);\n}\nreturn best;",
    more: "The window is valid when it has no repeats. Grow it on the right, and shrink it from the left only as much as needed to make it valid again.\nThe `prev >= left` check matters: a repeat from BEFORE the window shouldn't move left backwards.\nThe same pattern solves \"longest / shortest subarray where some condition holds\".",
    link: { url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", label: "LeetCode: Longest Substring Without Repeating Characters" }
  },
  {
    id: "pattern-anagram",
    deck: "Problems",
    added: "2026-12-29",
    q: "Are two strings anagrams of each other? O(n) idea?",
    a: "Different lengths → false. Count each character of the first string in a Map (+1), then subtract for the second (−1). If any count isn't 0 → false.\nSorting both strings and comparing also works, but costs O(n log n).",
    more: "Counting is the same tool as countPairs: (map.get(ch) ?? 0) + 1.\nFor only lowercase a–z, an array of 26 numbers works as the map: index = ch.charCodeAt(0) − 97.\nGrouping anagrams: use each word's sorted letters (or its letter counts) as a Map key.",
    link: { url: "https://leetcode.com/problems/valid-anagram/", label: "LeetCode: Valid Anagram" }
  },
  {
    id: "pairs-sum-to-k",
    deck: "Problems",
    added: "2026-12-29",
    q: "Count the pairs i < j with A[i] + A[j] = K, in O(n)?",
    a: "Map of value → how many times seen so far. For each a, the only partner that works is K − a: add how many of those you've seen, THEN record a.\nChecking before recording means a never pairs with itself. Every earlier copy is its own pair, so add the whole count.",
    code: "for (const a of nums) {\n  count += seen.get(K - a) ?? 0;\n  seen.set(a, (seen.get(a) ?? 0) + 1);\n}",
    more: "Trace [3, 3, 7] with K = 10: at the first 3, you need a 7 (seen 0). At the second 3, you need a 7 (seen 0). At the 7, you need a 3 (seen 2) → count = 2, the pairs (0, 2) and (1, 2).\n`?? 0` turns \"never seen\" (undefined) into 0, so the + 1 works.\nWatch for the comma typo `(map.get(a), 0) + 1`: that's always 1.",
    link: { url: "https://leetcode.com/problems/two-sum/", label: "LeetCode: Two Sum (the same idea)" }
  },

  // ---------- Recursion & sorting ----------
  {
    id: "rec-two-parts",
    deck: "Recursion & sorting",
    added: "2026-12-29",
    q: "What two parts does every recursive function need?",
    a: "A base case that stops without calling itself, and a recursive case that calls itself on a SMALLER problem, moving toward the base case.\nMiss the base case (or never reach it) and it recurses until the stack overflows.",
    more: "To write one, trust the recursion: assume the call on the smaller problem already returns the right answer, and only work out how to use it.\nExample: sum(arr) = arr[0] + sum(rest). Base case: an empty array sums to 0.\nCheck that every path moves toward the base case: smaller n, a shorter array, or a child node.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Glossary/Recursion", label: "MDN: Recursion" }
  },
  {
    id: "rec-stack-overflow",
    deck: "Recursion & sorting",
    added: "2026-12-29",
    q: "\"Maximum call stack size exceeded\": what does it mean, and how do you fix it?",
    a: "Every call adds a frame to the call stack. Recursing too deep (no base case, or a very deep input) runs out of stack.\nFix the base case, or rewrite it as a loop with your own array as the stack.\nRecursion uses O(depth) memory even when it looks free.",
    more: "Each waiting call keeps its local variables on the stack until it returns. JS engines usually allow about 10,000 frames, though it varies.\nA linked list or a very unbalanced tree with 100,000 nodes will overflow with plain recursion.\nThe loop version: push the start onto an array; while it isn't empty, pop an item, process it, and push its children.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion", label: "MDN: InternalError: too much recursion" }
  },
  {
    id: "rec-memoization",
    deck: "Recursion & sorting",
    added: "2026-12-29",
    q: "Why is plain recursive Fibonacci slow, and how does memoization fix it?",
    a: "fib(n − 1) + fib(n − 2) recomputes the same values over and over → O(2ⁿ).\nCache each result in a Map the first time. Each n is then computed once → O(n).",
    code: "const memo = new Map<number, number>();\nconst fib = (n: number): number => {\n  if (n < 2) return n;\n  if (!memo.has(n)) memo.set(n, fib(n - 1) + fib(n - 2));\n  return memo.get(n)!;\n};",
    more: "Draw the call tree for fib(5): fib(3) is computed twice and fib(2) three times. The repeats explode as n grows.\nMemoization = top-down: recursion plus a cache. The bottom-up version fills a table from small to big (dynamic programming), or keeps just the last two values for O(1) space.\nIt only helps when the same inputs come back (overlapping subproblems).",
    link: { url: "https://en.wikipedia.org/wiki/Memoization", label: "Wikipedia: Memoization" }
  },
  {
    id: "sort-merge-vs-quick",
    deck: "Recursion & sorting",
    added: "2026-12-29",
    q: "Merge sort vs quick sort?",
    a: "Merge sort: split in half, sort each half, merge them. Always O(n log n), stable, but needs O(n) extra memory.\nQuick sort: pick a pivot, put smaller items on one side and bigger on the other, recurse. O(n log n) on average, O(n²) with bad pivots, sorts in place, not stable.",
    more: "Merge sort does its work while MERGING: two sorted halves merge in O(n), and there are log n levels of halving → O(n log n).\nQuick sort does its work while PARTITIONING, before it recurses. Already-sorted input with \"pick the first item\" as the pivot is the classic O(n²) case. A random pivot avoids it.\nJS engines use TimSort, a merge sort hybrid.",
    link: { url: "https://en.wikipedia.org/wiki/Merge_sort", label: "Wikipedia: Merge sort" }
  },
  {
    id: "sort-stable",
    deck: "Recursion & sorting",
    added: "2026-12-29",
    q: "What does \"stable sort\" mean, and is JavaScript's sort stable?",
    a: "Items that compare as equal keep their original order. That matters when you sort by one field and then by another.\nYes: Array.prototype.sort has been required to be stable since ES2019.",
    more: "Example: sort people by city, then by name. If the sort is stable, people with the same name stay in city order.\nAlways pass a comparator for numbers: (a, b) => a - b ascending, b - a descending.\nsort changes the array in place. Use toSorted() (ES2023) when you need a sorted copy and want the original left alone.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort", label: "MDN: Array.prototype.sort()" }
  },

  // ---------- SQL ----------
  {
    id: "sql-inner-vs-left-join",
    deck: "SQL",
    added: "2026-12-29",
    q: "INNER JOIN vs LEFT JOIN?",
    a: "INNER JOIN: only rows that have a match on both sides.\nLEFT JOIN: every row from the left table. Where there's no match, the right table's columns are NULL.\n\"All users and their orders, including users with no orders\" → LEFT JOIN.",
    code: "SELECT u.id, o.id AS order_id\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id;",
    more: "A LEFT JOIN trap: putting a condition on the right table in WHERE (e.g. WHERE o.status = 'paid') throws away the NULL rows, so it quietly behaves like an INNER JOIN. Put that condition in the ON clause instead.\nFinding rows with NO match: LEFT JOIN … WHERE o.id IS NULL.",
    link: { url: "https://en.wikipedia.org/wiki/Join_(SQL)", label: "Wikipedia: Join (SQL)" }
  },
  {
    id: "sql-where-vs-having",
    deck: "SQL",
    added: "2026-12-29",
    q: "WHERE vs HAVING?",
    a: "WHERE filters rows BEFORE grouping. HAVING filters groups AFTER GROUP BY, so it can use COUNT, SUM and other aggregates.",
    code: "SELECT user_id, COUNT(*) AS paid_orders\nFROM orders\nWHERE status = 'paid'\nGROUP BY user_id\nHAVING COUNT(*) >= 3;",
    more: "The order the database actually runs a query in: FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.\nThat's why WHERE can't use COUNT(*) (there are no groups yet), and why many databases won't let you use a SELECT alias in WHERE.\nFilter in WHERE whenever you can: fewer rows to group.",
    link: { url: "https://en.wikipedia.org/wiki/Having_(SQL)", label: "Wikipedia: Having (SQL)" }
  },
  {
    id: "sql-index-cost",
    deck: "SQL",
    added: "2026-12-29",
    q: "What does an index do, and what does it cost?",
    a: "It's a sorted structure (usually a B-tree) on one or more columns, so the database finds rows in O(log n) instead of scanning the whole table.\nCost: extra storage, and slower INSERT / UPDATE / DELETE, because the index has to be updated too. Index the columns you often filter or join on.",
    more: "An index is like the index at the back of a book: jump to the page instead of reading every page.\nA composite index on (a, b) helps queries that filter on a, or on a and b, but usually not on b alone.\nAn index doesn't help (or isn't used) when you wrap the column in a function, e.g. WHERE LOWER(email) = …, unless you index that expression.",
    link: { url: "https://use-the-index-luke.com/", label: "Use The Index, Luke (SQL indexing guide)" }
  },
  {
    id: "sql-n-plus-one",
    deck: "SQL",
    added: "2026-12-29",
    q: "What's the N+1 query problem?",
    a: "One query to get a list, then one more query per item inside a loop: N+1 round trips to the database.\nFix: a single query with a JOIN, or `WHERE id IN (...)`. It's the database version of `find` inside a loop vs building a Map once.",
    more: "It often hides inside an ORM: loading 100 orders, then touching order.user in a loop, quietly runs 100 more queries.\nEach query has a fixed cost (a network round trip, parsing), so 101 small queries are much slower than 1 bigger one.\nFixes: JOIN, WHERE id IN (...) and then a Map in code, or the ORM's eager loading (include / preload)."
  },
  {
    id: "sql-transaction",
    deck: "SQL",
    added: "2026-12-29",
    q: "What's a transaction, and when do you need one?",
    a: "A group of statements that either all succeed (COMMIT) or all get undone (ROLLBACK).\nUse one when several writes must stay consistent with each other, e.g. taking a payment and creating the order. The guarantees are called ACID: atomic, consistent, isolated, durable.",
    more: "Classic example: a bank transfer subtracts from A and adds to B. If it crashes in between without a transaction, the money disappears.\nIsolation levels control how much transactions running at the same time can see of each other's unfinished changes.\nKeep transactions short: they hold locks, and other queries wait on them.",
    link: { url: "https://en.wikipedia.org/wiki/ACID", label: "Wikipedia: ACID" }
  },

  // ---------- OOP ----------
  {
    id: "oop-four-ideas",
    deck: "OOP",
    added: "2026-12-29",
    q: "The four OOP ideas, one line each?",
    a: "Encapsulation: keep state private, change it only through methods.\nAbstraction: show WHAT something does, hide HOW.\nInheritance: a class extends another and reuses its code.\nPolymorphism: the same method call behaves differently depending on the object's type.",
    more: "Small TS examples: encapsulation is `private balance` plus a deposit() method that checks the amount. Polymorphism is `shapes.forEach(s => s.area())`, where each shape class has its own area().\nIn interviews, a real example from your own code beats textbook definitions.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming", label: "MDN: Object-oriented programming" }
  },
  {
    id: "oop-composition-vs-inheritance",
    deck: "OOP",
    added: "2026-12-29",
    q: "Composition vs inheritance: which is usually preferred, and why?",
    a: "Usually composition (\"has a\"): build objects from smaller parts you can swap or test separately.\nInheritance (\"is a\") ties the child closely to the parent, and deep hierarchies get hard to change.\nRule of thumb: favour composition, and inherit only for a true \"is a\" relationship.",
    more: "Inheritance problem example: Bird has fly(), then Penguin extends Bird. Now Penguin has a fly() it shouldn't.\nWith composition, an object gets abilities by holding parts (a flyer, a swimmer) or by having them passed in, so you mix only what's needed.\nPassing parts in through the constructor (dependency injection) also makes testing easy: give it a fake part.",
    link: { url: "https://en.wikipedia.org/wiki/Composition_over_inheritance", label: "Wikipedia: Composition over inheritance" }
  },
  {
    id: "oop-interface-vs-class-ts",
    deck: "TypeScript",
    added: "2026-12-29",
    q: "type alias vs interface: what can each do that the other can't?",
    a: "Interface only: declaration merging (declare it twice → one combined type), and `extends` reports conflicting properties as an error.\nType only: unions, tuples, aliases for primitives, mapped and conditional types.\nBoth: describe object shapes, can be extended (`extends` vs `&`), and a class can `implements` either one.",
    code: "interface User { id: string }\ninterface User { name: string }  // merged → { id; name }\n\ntype Status = \"loading\" | \"error\" | \"done\";        // union: type only\ntype ReadOnly<T> = { readonly [K in keyof T]: T[K] }; // mapped: type only",
    more: "Merging is how you add fields to library types, e.g. `interface Window { myGlobal: string }`. It's also a trap: two interfaces with the same name in one scope silently combine.\nConflicts: `interface B extends A` with a clashing property type is a compile error. `type B = A & { id: number }` when A has `id: string` silently gives `id: never`, so you only find out later.\nA class can implement a type alias only if it's an object type, not a union.\nBoth disappear at runtime, so `x instanceof User` doesn't work for either (unlike a class, which is real code).\nInterview line: \"interface for object shapes, especially public or extendable ones; type for unions, tuples and type transformations. Mostly a team convention.\"",
    link: { url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces", label: "TypeScript handbook: type aliases vs interfaces" }
  },
  {
    id: "oop-single-responsibility",
    deck: "OOP",
    added: "2026-12-29",
    q: "What's the Single Responsibility Principle?",
    a: "A class or function should have one reason to change. If you need \"and\" to describe what it does, split it.\nIt's the S in SOLID.",
    more: "Example: a function that fetches orders AND calculates totals AND formats an email has three reasons to change. Split it into fetchOrders, calculateTotal and formatOrderEmail. Each one is easier to name, test and reuse.\nThe rest of SOLID: Open/closed, Liskov substitution, Interface segregation, Dependency inversion.",
    link: { url: "https://en.wikipedia.org/wiki/Single-responsibility_principle", label: "Wikipedia: Single-responsibility principle" }
  },

  // ---------- Interview: behavioural ----------
  {
    id: "beh-star-format",
    deck: "Interview",
    added: "2026-12-29",
    q: "What's the STAR format for behavioural answers?",
    a: "Situation, Task, Action, Result.\nSpend most of the time on Action: what YOU did (say \"I\", not \"we\"). End with the result, a number if you have one, and what you learned. Aim for about 2 minutes.",
    more: "Rough timing: Situation and Task in 20–30 seconds, Action about a minute, Result 20–30 seconds.\nPrepare 4–5 stories you can bend to many questions: a hard bug, a disagreement, a mistake you made, something you're proud of, a time you learned something fast.\nWrite them down as bullet points, not scripts, so they sound natural.",
    link: { url: "https://en.wikipedia.org/wiki/Situation,_task,_action,_result", label: "Wikipedia: Situation, task, action, result" }
  },
  {
    id: "beh-hard-bug",
    deck: "Interview",
    added: "2026-12-29",
    q: "\"Tell me about a hard bug you fixed\": what should your answer show?",
    a: "How you narrowed it down (reproduce it, read the logs, rule things out), the root cause, the fix, and what you did so it can't happen again (a test, an alert).\nPrepare one real story before the interview.",
    more: "A strong structure: what users saw → how you reproduced it → what you ruled out → the actual cause → the fix → how you made sure it can't come back.\nShow judgement: why you looked where you looked first.\nIt's fine if the bug was your own. Owning it and fixing it well comes across as mature."
  },
  {
    id: "beh-disagreement",
    deck: "Interview",
    added: "2026-12-29",
    q: "\"Tell me about a disagreement with a teammate\": what should your answer show?",
    a: "That you listened, argued from the goal and the facts rather than who's right, reached a decision (even if it wasn't yours) and kept a good working relationship.\nDon't blame the other person.",
    more: "Good phrases: \"I wanted to understand their reasoning first\", \"we agreed on what success looked like\", \"we tried a small experiment\", \"I disagreed but committed to the team's decision\".\nPick a real but low-drama example, where you disagreed about technical choices, not about someone's character.\nEnd with what you'd do the same or differently."
  },
  {
    id: "beh-questions-to-ask",
    deck: "Interview",
    added: "2026-12-29",
    q: "What should you ask the interviewer at the end?",
    a: "Always have 2–3 questions ready. For example: what a normal week looks like, how the team reviews and ships code, what success looks like in the first 3 months, and the team's biggest challenge right now.\n\"No questions\" comes across as not interested.",
    more: "Ask questions that help YOU decide, and that show you listened: refer back to something they said earlier.\nGood extras: how on-call or incidents work, how much time goes to new work vs maintenance, how people grow from junior to senior.\nLeave salary and holiday questions for the recruiter or a later stage."
  },
  {
    id: "beh-dont-know",
    deck: "Interview",
    added: "2026-12-29",
    q: "What do you do when you don't know the answer?",
    a: "Say so honestly, then reason out loud from what you do know (\"I haven't used X, but I'd expect it to…\"), or explain how you'd find out.\nNever bluff: interviewers can tell, and it costs more than \"I don't know\".",
    more: "A useful pattern: \"I'm not sure. Here's how I'd think about it…\", then reason out loud, then \"I'd confirm by checking the docs or writing a quick test.\"\nIn live coding, say which part you're unsure of (\"I don't remember if splice changes the array, I'll check\") instead of guessing quietly.\nInterviewers are checking how you handle the edge of your knowledge."
  },
  {
    id: "js-types-vs-structures",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "What's the difference between JS data types and data structures?",
    a: "Types: string, number, boolean, undefined, null, bigint, symbol (+ object).\nStructures: array, object, Map, Set (CS: stack, queue, linked list, tree, graph, heap)."
  },
  {
    id: "react-usememo-vs-usecallback",
    deck: "React",
    added: "2026-12-29",
    q: "useMemo vs useCallback?",
    a: "useMemo caches a VALUE (computed result).\nuseCallback caches a FUNCTION (same reference between renders, so memoized children don't re-render)."
  },
  {
    id: "oop-instance-vs-inheritance",
    deck: "OOP",
    added: "2026-12-29",
    q: "Class, instance, inheritance: how do they relate?",
    a: "Class = the blueprint. Instance = one object made from it (`new Dog()`). Inheritance = a class built on another class (`class Dog extends Animal`), reusing its methods and adding or overriding some.\nThey're not alternatives: an instance of Dog is also an instance of Animal.",
    code: "class Animal { speak() { return \"...\"; } }\nclass Dog extends Animal { speak() { return \"Woof\"; } } // inheritance\n\nconst rex = new Dog();      // instance\nrex instanceof Dog;         // true\nrex instanceof Animal;      // true (via inheritance)",
    more: "Instance is about OBJECTS (one thing made from a class). Inheritance is about CLASSES (one class based on another).\nThe pairs interviewers really compare: class vs instance, and inheritance vs composition (see the composition card).\n`super(...)` calls the parent's constructor, and `super.method()` calls the parent's version of an overridden method.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends", label: "MDN: extends" }
  },
  {
    id: "oop-four-pillars",
    deck: "OOP",
    added: "2026-12-29",
    q: "OOP four pillars?",
    a: "Encapsulation (hide internals), Abstraction (simple interface), Inheritance (reuse parent class), Polymorphism (different classes, same interface)."
  },
  {
    id: "js-event-loop-one-breath",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "Event loop in one breath?",
    a: "Single thread runs JS; slow I/O is handed to the system; when done, its callback goes in a queue; the event loop runs queued callbacks when the thread is free."
  },
  {
    id: "js-microtask-order",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "Order: console.log, setTimeout 0, Promise.then?",
    a: "Sync code → microtasks (promises) → macrotasks (setTimeout). A, D, C, B",
    code: "console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");"
  },
  {
    id: "prob-third-highest-podium",
    deck: "Problems",
    added: "2026-12-29",
    q: "3rd-highest price in O(n)?",
    a: "Podium: gold/silver/bronze above the loop; new record pushes the others down (bronze = silver, silver = gold, gold = p).",
    code: "let gold = -Infinity, silver = -Infinity, bronze = -Infinity;\nfor (const p of prices) {\n  if (p > gold) { bronze = silver; silver = gold; gold = p; }\n  else if (p > silver) { bronze = silver; silver = p; }\n  else if (p > bronze) { bronze = p; }\n}"
  },
  {
    id: "sw-template",
    deck: "Problems",
    added: "2026-12-29",
    q: "Sliding window template?",
    a: "add arr[right] → while invalid: remove arr[left], left++ → best = max(best, right - left + 1)",
    code: "let left = 0, sum = 0, best = 0;\nfor (let right = 0; right < arr.length; right++) {\n  sum += arr[right];\n  while (sum > budget) { sum -= arr[left]; left++; }\n  best = Math.max(best, right - left + 1);\n}"
  },
  {
    id: "sw-right-minus-left-plus-one",
    deck: "Problems",
    added: "2026-12-29",
    q: "Why right - left + 1?",
    a: "Both ends are inside the window (inclusive). Subtracting counts gaps; +1 adds the first item."
  },
  {
    id: "loop-running-vars-above",
    deck: "Problems",
    added: "2026-12-29",
    q: "Where do running variables go?",
    a: "ABOVE the loop. Inside the loop they reset every pass."
  },
  {
    id: "sw-while-vs-if",
    deck: "Problems",
    added: "2026-12-29",
    q: "while vs if when shrinking?",
    a: "while: it may need to shrink several times in one pass; it's skipped entirely if already valid."
  },
  {
    id: "test-forgot-reduce",
    deck: "Interview",
    added: "2026-12-29",
    q: "Forgot reduce/map in a test?",
    a: "Write a plain for loop: let total = 0; for (const x of items) total += x.price;"
  },
  {
    id: "beh-clarify-vague",
    deck: "Interview",
    added: "2026-12-29",
    q: "Vague question in interview?",
    a: "Clarify first: \"Do you mean primitive types like string, or data structures like arrays and maps?\""
  },
  {
    id: "js-var-let-const",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "var vs let vs const?",
    a: "let and const are block-scoped ({ }); var is function-scoped and hoisted as undefined.\nconst means the variable can't be reassigned, NOT that the value is frozen: a const array can still be pushed to.\nDefault to const, use let when you reassign, avoid var.",
    code: "const arr = [1];\narr.push(2);   // fine\narr = [];      // TypeError: assignment to constant",
    more: "Classic var bug: `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))` prints 3, 3, 3 because there's one shared i. With let, each loop pass gets its own i, so it prints 0, 1, 2.\nlet/const are also hoisted, but you can't touch them before the line that declares them (the \"temporal dead zone\"); you get a ReferenceError instead of undefined.\nTo actually freeze an object: Object.freeze(obj) (shallow).",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let", label: "MDN: let" }
  },
  {
    id: "js-double-vs-triple-equals",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "== vs ===?",
    a: "=== checks value AND type, with no conversion. == converts types first, so `\"5\" == 5` is true and `0 == \"\"` is true.\nAlways use ===. The one common exception: `x == null` catches both null and undefined.",
    more: "Weird == results to know exist: `[] == false` is true, `null == 0` is false, `NaN == NaN` is false (NaN isn't equal to anything, even itself: use Number.isNaN).\nObjects and arrays are compared by reference with both: `[1] === [1]` is false because they're two different arrays in memory.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness", label: "MDN: Equality comparisons" }
  },
  {
    id: "js-null-vs-undefined",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "null vs undefined?",
    a: "undefined = never set: a missing variable value, a missing property, a function with no return.\nnull = deliberately empty, set on purpose by a programmer.\n`??` treats both as missing.",
    more: "typeof undefined is \"undefined\"; typeof null is \"object\" (a famous old bug in JS that can't be fixed now).\n`a ?? b` uses b only when a is null or undefined. `a || b` uses b for ANY falsy value, including 0 and \"\", which is often a bug: `count || 10` turns a real 0 into 10.\nOptional chaining `user?.address?.city` returns undefined instead of crashing when something in the chain is missing.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing", label: "MDN: Nullish coalescing (??)" }
  },
  {
    id: "js-truthy-falsy",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "Which values are falsy in JS?",
    a: "false, 0, -0, 0n, \"\" (empty string), null, undefined, NaN.\nEverything else is truthy, including \"0\", \"false\", [] and {}.",
    more: "The trap: `if (arr)` is true for an empty array. Check `arr.length` instead.\nIn React, `{items.length && <List />}` renders a literal 0 on screen when the list is empty. Use `{items.length > 0 && <List />}`.\n`!!value` converts anything to a real boolean.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Glossary/Falsy", label: "MDN: Falsy" }
  },
  {
    id: "js-primitive-vs-reference",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "Primitive vs reference values: what happens when you copy them?",
    a: "Primitives (string, number, boolean…) are copied by value: changing the copy doesn't touch the original.\nObjects and arrays are copied by reference: both variables point at the SAME object, so changing one changes \"both\".",
    code: "const a = { n: 1 };\nconst b = a;\nb.n = 2;\nconsole.log(a.n); // 2",
    more: "This is why React says \"don't mutate state\": if you change the same object, React compares old === new, sees the same reference, and skips the re-render.\nTo copy: `{ ...obj }` or `[...arr]` make a SHALLOW copy (nested objects are still shared). `structuredClone(obj)` makes a deep copy.\nFunction arguments work the same way: passing an object lets the function change the caller's object.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone", label: "MDN: structuredClone (deep copy)" }
  },
  {
    id: "js-closure",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "What is a closure?",
    a: "A function that remembers the variables from where it was created, even after that outer function has finished.\nUsed for private state, factories and callbacks.",
    code: "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();\nnext(); // 1\nnext(); // 2",
    more: "`count` can't be reached from outside: only the returned function can see it. That's encapsulation without a class.\nEvery callback you write (event handlers, setTimeout, .map(x => x * factor)) is using a closure.\nReact connection: a \"stale closure\" is when a useEffect or setInterval callback remembers an old value of state from an earlier render. Fix by adding it to the dependency array or using the updater form `setCount(c => c + 1)`.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures", label: "MDN: Closures" }
  },
  {
    id: "js-hoisting",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "What is hoisting?",
    a: "JS processes declarations before running the code. Function declarations can be called before they're written. var exists early as undefined. let/const exist but throw if used before their line.",
    more: "`sayHi(); function sayHi() {}` works.\n`sayHi(); const sayHi = () => {}` throws, because it's a const holding a function, not a function declaration.\nIn practice: declare things before you use them and you'll never think about this.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting", label: "MDN: Hoisting" }
  },
  {
    id: "js-this-arrow",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "Arrow function vs regular function: what's the real difference?",
    a: "Arrow functions don't have their own `this`: they use the `this` from where they were written. Regular functions get `this` from HOW they're called (obj.method() → obj).\nArrows also have no `arguments` and can't be used with `new`.",
    code: "const timer = {\n  seconds: 0,\n  start() {\n    setInterval(() => this.seconds++, 1000); // arrow: this = timer\n  },\n};",
    more: "With a regular `function () { this.seconds++ }` inside setInterval, `this` would NOT be timer (it's called by the timer system), so the code breaks.\nRule of thumb: arrows for callbacks, regular functions (or method shorthand) for object methods that use `this`.\n`fn.bind(obj)` creates a copy of a regular function with `this` locked to obj.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions", label: "MDN: Arrow functions" }
  },
  {
    id: "js-promise-async-await",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "Promise vs async/await?",
    a: "A Promise is an object for a value that arrives later: pending → fulfilled or rejected.\nasync/await is nicer syntax over promises: `await` pauses that function (not the whole program) until the promise settles. Errors go to try/catch.",
    code: "async function load() {\n  try {\n    const res = await fetch(\"/api/user\");\n    return await res.json();\n  } catch (err) {\n    console.error(err);\n  }\n}",
    more: "An async function ALWAYS returns a promise, even if you return a plain value.\nSequential vs parallel: `await a(); await b();` waits for a before starting b. `await Promise.all([a(), b()])` runs them at the same time.\nPromise.all rejects as soon as one fails; Promise.allSettled waits for all and tells you which failed.\nForgetting `await` is a classic bug: you get a Promise object instead of the data.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises", label: "MDN: How to use promises" }
  },
  {
    id: "js-map-filter-reduce",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "map vs filter vs reduce vs forEach?",
    a: "map: new array, same length, each item transformed.\nfilter: new array with only items that pass the test.\nreduce: boil the array down to ONE value (sum, object, count).\nforEach: just runs code per item, returns undefined.",
    code: "const prices = items.map(i => i.price);\nconst cheap = items.filter(i => i.price < 10);\nconst total = items.reduce((sum, i) => sum + i.price, 0);",
    more: "None of them change the original array.\nAlways pass reduce's starting value (the `0`): without it, reduce on an empty array throws.\nYou can't `break` out of forEach; use a for...of loop if you need to stop early, or .find/.some.\nIf you blank on the syntax in an interview, a plain for loop is always fine.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce", label: "MDN: Array.reduce" }
  },
  {
    id: "js-mutating-array-methods",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "Which array methods change the original array?",
    a: "Mutate: push, pop, shift, unshift, splice, sort, reverse, fill.\nDon't mutate: map, filter, slice, concat, and the newer toSorted, toReversed, toSpliced, with.",
    more: "`arr.sort()` sorts in place AND returns the same array, so `const sorted = arr.sort()` also changed arr.\nDefault sort compares as strings: `[10, 9, 1].sort()` gives [1, 10, 9]. Always pass a compare: `.sort((a, b) => a - b)`.\nIn React state, use the non-mutating versions (or copy first with [...arr]).",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted", label: "MDN: Array.toSorted" }
  },
  {
    id: "js-event-delegation",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "Event bubbling and event delegation?",
    a: "Bubbling: a click on a child also fires on its parent, grandparent… up to the document.\nDelegation: put ONE listener on the parent and check `event.target`, instead of a listener on every child.",
    more: "Delegation also works for children added later, since the listener is on the parent.\n`event.stopPropagation()` stops the bubbling; `event.preventDefault()` stops the browser's default action (following a link, submitting a form). They're different things.\nReact attaches its event listeners at the root and uses delegation for you.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling", label: "MDN: Event bubbling" }
  },
  {
    id: "js-debounce-throttle",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "Debounce vs throttle?",
    a: "Debounce: wait until the user STOPS for X ms, then run once (search box as you type).\nThrottle: run at most once every X ms while it keeps happening (scroll, resize).",
    code: "function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}",
    more: "Writing debounce is a common interview question. Notice it's a closure: `timer` survives between calls.\nEach new call cancels the previous timer, so only the last one gets to run.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Glossary/Debounce", label: "MDN: Debounce" }
  },
  {
    id: "ts-why",
    deck: "TypeScript",
    added: "2026-12-30",
    q: "What does TypeScript actually give you?",
    a: "Type checking BEFORE the code runs: typos, wrong arguments and missing null checks show up in the editor, not in production.\nTypes are erased when compiled, so there's zero runtime checking.",
    more: "Because types disappear at runtime, data from an API is NOT checked just because you wrote `as User`. Validate it (e.g. with zod) if you don't trust it.\nOther wins: autocomplete, safer refactors (rename a field and see every place that breaks), and types as documentation.",
    link: { url: "https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html", label: "TS Handbook: TypeScript for JS programmers" }
  },
  {
    id: "ts-any-vs-unknown",
    deck: "TypeScript",
    added: "2026-12-30",
    q: "any vs unknown?",
    a: "any turns type checking OFF: you can do anything with it, and mistakes slip through.\nunknown means \"could be anything, prove it first\": you must narrow it (typeof, instanceof, a check) before using it.\nPrefer unknown.",
    code: "function len(x: unknown) {\n  if (typeof x === \"string\") return x.length; // ok after the check\n  return 0;\n}",
    more: "Narrowing = TS understanding that after `if (typeof x === \"string\")`, x is a string inside that block. Works with typeof, instanceof, `in`, and checking a shared field like `kind` (a \"discriminated union\").\n`catch (err)` gives you unknown in strict mode, which is why you write `if (err instanceof Error) err.message`.",
    link: { url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html", label: "TS Handbook: Narrowing" }
  },
  {
    id: "ts-generics",
    deck: "TypeScript",
    added: "2026-12-30",
    q: "What are generics?",
    a: "Type parameters: write a function/type once and let the caller decide the type, while keeping it type-safe.\n`function first<T>(arr: T[]): T | undefined` returns a number for number[] and a string for string[].",
    more: "You already use them: `Array<number>`, `Promise<User>`, `useState<string>()`, `Map<string, number>`.\nWithout generics you'd need `any` (losing safety) or one function per type.\nConstraints limit what T can be: `<T extends { id: string }>` means \"anything with an id\".",
    link: { url: "https://www.typescriptlang.org/docs/handbook/2/generics.html", label: "TS Handbook: Generics" }
  },
  {
    id: "react-what-is",
    deck: "React",
    added: "2026-12-30",
    q: "What does React actually do?",
    a: "You describe what the UI should look like for the current data (state/props). When the data changes, React re-runs your component and updates only the parts of the real DOM that changed.\nIt's a UI library, not a full framework (routing, data fetching come from elsewhere or Next.js).",
    more: "Virtual DOM / reconciliation: React compares the new element tree with the previous one (\"diffing\") and applies the minimal set of DOM changes. DOM updates are the slow part, so doing fewer is the win.\nDeclarative vs imperative: you say WHAT (`{isOpen && <Menu />}`), not HOW (`menu.style.display = \"block\"`).\nJSX is just syntax that compiles to function calls creating plain objects.",
    link: { url: "https://react.dev/learn/thinking-in-react", label: "react.dev: Thinking in React" }
  },
  {
    id: "react-props-vs-state",
    deck: "React",
    added: "2026-12-30",
    q: "Props vs state?",
    a: "Props: data passed IN from the parent. Read-only for the child.\nState: data the component owns and can change (useState). Changing it re-renders the component.\nData flows down via props; changes flow up via callback props.",
    more: "If two siblings need the same data, \"lift state up\" to their closest common parent and pass it down as props.\nDon't copy props into state (`useState(props.value)`): it only reads the prop once and gets out of sync.\nIf a value can be calculated from props/state, calculate it during render instead of storing it in more state.",
    link: { url: "https://react.dev/learn/sharing-state-between-components", label: "react.dev: Sharing state (lifting state up)" }
  },
  {
    id: "react-rerender-triggers",
    deck: "React",
    added: "2026-12-30",
    q: "What makes a React component re-render?",
    a: "1) Its own state changes. 2) Its parent re-renders (children re-render by default, even if props didn't change). 3) A context it uses changes.\nRe-rendering just means calling the function again; it doesn't always mean DOM changes.",
    more: "React.memo(Component) skips the re-render when props are the same (shallow ===). That's why useCallback/useMemo exist: to keep props the same reference so memo works.\nDon't optimise early: re-renders are usually cheap. Reach for memo when something is measurably slow.\nSetting state to the same value (Object.is equal) is skipped.",
    link: { url: "https://react.dev/learn/render-and-commit", label: "react.dev: Render and commit" }
  },
  {
    id: "react-dont-mutate-state",
    deck: "React",
    added: "2026-12-30",
    q: "Why can't you just do `state.items.push(x)`?",
    a: "React decides whether to re-render by checking if the state is a NEW reference. Mutating keeps the same object, so React thinks nothing changed (and you've also changed the old value).\nCreate a new array/object instead.",
    code: "setItems([...items, newItem]);               // add\nsetItems(items.filter(i => i.id !== id));    // remove\nsetUser({ ...user, name: \"Alex\" });          // update a field",
    more: "When the new state depends on the old one, use the updater form: `setCount(c => c + 1)`. Calling `setCount(count + 1)` three times in one click only adds 1, because `count` is the same value in all three.\nState updates are batched and applied on the next render, so reading state right after setState still gives the old value.",
    link: { url: "https://react.dev/learn/updating-arrays-in-state", label: "react.dev: Updating arrays in state" }
  },
  {
    id: "react-useeffect",
    deck: "React",
    added: "2026-12-30",
    q: "useEffect: what's it for, and what does the dependency array do?",
    a: "For syncing with things OUTSIDE React (fetching, subscriptions, timers, DOM APIs). It runs after render.\nDeps: none → after every render; [] → once after mount; [a, b] → when a or b changes.\nReturn a cleanup function to undo it (clear timer, unsubscribe).",
    code: "useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id); // cleanup\n}, []);",
    more: "Cleanup runs before the effect runs again and when the component unmounts. Without it you get memory leaks or duplicate listeners.\nIn dev Strict Mode, React runs effects twice on mount on purpose to catch missing cleanups.\nYou often DON'T need an effect: calculating values from props, or reacting to a click (do that in the event handler).\nMissing a dependency = stale values. Don't silence the lint rule; fix the deps.",
    link: { url: "https://react.dev/learn/you-might-not-need-an-effect", label: "react.dev: You might not need an effect" }
  },
  {
    id: "react-keys",
    deck: "React",
    added: "2026-12-30",
    q: "Why do list items need a `key`, and why not the index?",
    a: "The key tells React which item is which between renders, so it can keep the right state/DOM with the right item.\nIndex breaks when items are reordered, inserted or removed: state (like an input's text) sticks to the position, not the item. Use a stable id.",
    more: "Index is OK only if the list never changes order and items are never inserted/removed.\nKeys must be unique among siblings, not globally.\nTrick: changing a component's key forces React to throw it away and create a fresh one (a quick way to reset its state).",
    link: { url: "https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key", label: "react.dev: Keys in lists" }
  },
  {
    id: "react-useref",
    deck: "React",
    added: "2026-12-30",
    q: "useRef vs useState?",
    a: "Both keep a value between renders. Changing state re-renders; changing ref.current does NOT.\nUse a ref for DOM elements (focus an input) and for values you need to keep but not show (a timer id, previous value).",
    code: "const inputRef = useRef(null);\n// <input ref={inputRef} />\ninputRef.current.focus();",
    more: "Don't read or write ref.current during render for anything shown on screen: the UI won't update when it changes.\nRule: if the screen should change when it changes → state. Otherwise → ref.",
    link: { url: "https://react.dev/reference/react/useRef", label: "react.dev: useRef" }
  },
  {
    id: "react-controlled-input",
    deck: "React",
    added: "2026-12-30",
    q: "Controlled vs uncontrolled input?",
    a: "Controlled: React state holds the value (`value={name} onChange={e => setName(e.target.value)}`). React is the single source of truth.\nUncontrolled: the DOM keeps the value; you read it when needed with a ref or FormData.",
    more: "Controlled lets you validate or format as the user types and reset the form easily.\nUncontrolled is simpler and fine for basic forms that you read once on submit.\nWarning \"changing an uncontrolled input to be controlled\" = value started as undefined. Initialise with \"\" instead.",
    link: { url: "https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable", label: "react.dev: Controlling an input" }
  },
  {
    id: "react-context",
    deck: "React",
    added: "2026-12-30",
    q: "What is Context, and when should you use it?",
    a: "A way to pass data deep down the tree without threading props through every level (\"prop drilling\").\nGood for app-wide things that rarely change: theme, logged-in user, language.",
    more: "Every component using a context re-renders when its value changes, so it's not great for fast-changing data.\nIt's not a state manager by itself: it just passes a value. Pair it with useState/useReducer, or use a library (Zustand, Redux) for big shared state.\nServer data (fetching/caching) is usually better handled by React Query / SWR.",
    link: { url: "https://react.dev/learn/passing-data-deeply-with-context", label: "react.dev: Passing data with context" }
  },
  {
    id: "react-custom-hook",
    deck: "React",
    added: "2026-12-30",
    q: "What's a custom hook, and what are the rules of hooks?",
    a: "A function starting with `use` that calls other hooks, to reuse stateful logic between components (useFetch, useDebounce).\nRules: only call hooks at the top level (not in if/loops/after an early return), and only from components or other hooks.",
    more: "Why the rule: React tracks hooks by their CALL ORDER. A hook inside an if changes the order between renders and the state gets mixed up.\nEach component calling a custom hook gets its own separate state; hooks share logic, not data.",
    link: { url: "https://react.dev/learn/reusing-logic-with-custom-hooks", label: "react.dev: Custom hooks" }
  },
  {
    id: "react-csr-ssr",
    deck: "React",
    added: "2026-12-30",
    q: "Client-side rendering vs server-side rendering?",
    a: "CSR: the server sends an almost empty HTML + JS; the browser builds the page. Slower first paint, worse SEO.\nSSR: the server sends ready-made HTML, then JS \"hydrates\" it to make it interactive. Faster first view, better SEO.\nNext.js does SSR (and static generation).",
    more: "SSG (static generation): HTML built once at build time, served from a CDN. Fastest, for pages that don't change per user.\nHydration error = server HTML and first client render don't match (often Date.now(), Math.random(), or reading window during render).\nReact Server Components (Next.js app router) run only on the server and send no JS for that component.",
    link: { url: "https://nextjs.org/docs/app/getting-started/server-and-client-components", label: "Next.js: Server and client components" }
  },
  {
    id: "web-type-a-url",
    deck: "Web basics",
    added: "2026-12-30",
    q: "What happens when you type a URL and press Enter?",
    a: "1) DNS turns the domain into an IP address. 2) Open a TCP connection + TLS handshake (HTTPS). 3) Send an HTTP request. 4) Server responds with HTML. 5) Browser parses HTML, fetches CSS/JS/images, builds the DOM, lays out and paints the page.",
    more: "Caches at every step: browser cache, DNS cache, CDN.\nJS in a <script> tag blocks parsing unless it's `defer` or `async`.\nYou don't need every detail: explain the big steps clearly, then go deeper wherever the interviewer asks.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work", label: "MDN: How browsers work" }
  },
  {
    id: "web-http-methods-status",
    deck: "Web basics",
    added: "2026-12-30",
    q: "Main HTTP methods and status code groups?",
    a: "GET read, POST create, PUT replace, PATCH update part, DELETE remove.\n2xx success (200 OK, 201 Created, 204 No Content), 3xx redirect, 4xx client's fault (400 bad request, 401 not logged in, 403 not allowed, 404 not found), 5xx server's fault (500).",
    more: "GET, PUT and DELETE should be idempotent: doing them twice has the same effect as once. POST usually isn't (two POSTs = two orders).\n401 vs 403: 401 = \"who are you?\" (log in), 403 = \"I know who you are, and no\".\nGET shouldn't change data and has no body; parameters go in the URL.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status", label: "MDN: HTTP status codes" }
  },
  {
    id: "web-rest-api",
    deck: "Web basics",
    added: "2026-12-30",
    q: "What makes an API \"RESTful\"?",
    a: "URLs name resources (nouns), HTTP methods say the action, it's stateless (each request carries everything it needs, e.g. the auth token).\n`GET /users/42`, `POST /users`, `DELETE /users/42`, not `POST /deleteUser`.",
    more: "Stateless means the server doesn't remember you between requests, so any server instance can handle any request (easy to scale).\nAlternatives: GraphQL (client asks for exactly the fields it wants from one endpoint), RPC/tRPC (call functions).",
    link: { url: "https://developer.mozilla.org/en-US/docs/Glossary/REST", label: "MDN: REST" }
  },
  {
    id: "web-storage-cookies",
    deck: "Web basics",
    added: "2026-12-30",
    q: "Cookies vs localStorage vs sessionStorage?",
    a: "Cookies: small, sent to the server with EVERY request, can be HttpOnly (JS can't read them). Used for sessions/auth.\nlocalStorage: ~5MB, stays until cleared, JS only, never sent to the server.\nsessionStorage: like localStorage but cleared when the tab closes.",
    more: "Storing auth tokens in localStorage means any XSS (injected script) can steal them; an HttpOnly, Secure, SameSite cookie is safer.\nlocalStorage only stores strings: JSON.stringify to save, JSON.parse to read (and wrap in try/catch). This flashcard app saves your progress that way.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API", label: "MDN: Web Storage API" }
  },
  {
    id: "web-cors",
    deck: "Web basics",
    added: "2026-12-30",
    q: "What is CORS, and how do you fix a CORS error?",
    a: "The browser blocks JS on one origin (domain + port + protocol) from reading responses from another, unless that server says it's allowed with `Access-Control-Allow-Origin`.\nThe fix is on the SERVER (add the header), not in your frontend code.",
    more: "It's a browser rule: curl and backend-to-backend calls don't care about CORS.\nFor some requests (e.g. with JSON body or custom headers) the browser first sends an OPTIONS \"preflight\" to ask permission.\nIn dev, a proxy (Vite/Next dev server) makes the request look same-origin.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS", label: "MDN: CORS" }
  },
  {
    id: "web-xss-csrf",
    deck: "Web basics",
    added: "2026-12-30",
    q: "XSS vs CSRF?",
    a: "XSS: an attacker gets their script to run on YOUR page (e.g. unescaped user input in HTML). Defend: escape output, avoid innerHTML / dangerouslySetInnerHTML.\nCSRF: another site makes the user's browser send a request to your site with their cookies. Defend: SameSite cookies, CSRF tokens.",
    more: "React escapes text in JSX by default, so `{userInput}` is safe; dangerouslySetInnerHTML is where XSS creeps back in.\nSQL injection is the server-side cousin: never build SQL by string concatenation, use parameterised queries.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS", label: "MDN: Cross-site scripting (XSS)" }
  },
  {
    id: "cs-stack-vs-heap",
    deck: "CS basics",
    added: "2026-12-30",
    q: "Call stack vs heap memory?",
    a: "Call stack: one frame per running function call (its local variables), pushed on call and popped on return. Small and ordered.\nHeap: big unordered area where objects and arrays live; freed by the garbage collector when nothing references them anymore.",
    more: "Too-deep recursion fills the stack → \"Maximum call stack size exceeded\".\nMemory leak in JS = something still references objects you no longer need (forgotten listeners, timers, growing global arrays/caches), so the GC can't free them.\nThe call stack is also what you see in an error's stack trace.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management", label: "MDN: Memory management" }
  },
  {
    id: "cs-process-vs-thread",
    deck: "CS basics",
    added: "2026-12-30",
    q: "Process vs thread?",
    a: "Process: a running program with its OWN memory. Processes are isolated from each other.\nThread: a line of execution inside a process; threads SHARE the process's memory (fast to share data, but needs care: race conditions).",
    more: "Concurrency = juggling several tasks (taking turns); parallelism = actually running at the same moment on multiple cores.\nJS runs your code on one thread and gets concurrency from the event loop. For real parallel work: Web Workers (browser), worker_threads or multiple processes (Node).\nRace condition: the result depends on timing, e.g. two requests reading then writing the same counter.",
    link: { url: "https://en.wikipedia.org/wiki/Thread_(computing)", label: "Wikipedia: Thread (computing)" }
  },
  {
    id: "cs-compiled-vs-interpreted",
    deck: "CS basics",
    added: "2026-12-30",
    q: "Compiled vs interpreted, and where does JS fit?",
    a: "Compiled: translated to machine code before running (C, Go, Rust). Interpreted: read and run line by line.\nJS is JIT-compiled: the engine (V8) starts interpreting, then compiles hot code to fast machine code while it runs.\nTypeScript is transpiled to JavaScript first.",
    more: "Transpile = translate source to other source (TS → JS, modern JS → older JS). Compile usually means down to machine code or bytecode.\nV8 powers both Chrome and Node.js.",
    link: { url: "https://en.wikipedia.org/wiki/Just-in-time_compilation", label: "Wikipedia: Just-in-time compilation" }
  },
  {
    id: "cs-queue-vs-stack",
    deck: "CS basics",
    added: "2026-12-30",
    q: "Queue vs stack, and where do you see each?",
    a: "Stack = LIFO (last in, first out): undo history, the call stack, matching brackets, DFS.\nQueue = FIFO (first in, first out): task queues in the event loop, print jobs, BFS.",
    more: "In JS a stack is an array with push/pop (both O(1)).\nA queue with push/shift works, but shift is O(n) because every item moves down. For big queues, keep a head index instead of shifting.\nPriority queue / heap: always gives you the smallest (or largest) item next, O(log n) per operation.",
    link: { url: "https://en.wikipedia.org/wiki/Queue_(abstract_data_type)", label: "Wikipedia: Queue" }
  },
  {
    id: "cs-binary-search",
    deck: "CS basics",
    added: "2026-12-30",
    q: "Binary search: when can you use it, and how does it work?",
    a: "Only on SORTED data. Look at the middle: if the target is smaller go left, else go right. Halve each step → O(log n).",
    code: "let lo = 0, hi = arr.length - 1;\nwhile (lo <= hi) {\n  const mid = Math.floor((lo + hi) / 2);\n  if (arr[mid] === target) return mid;\n  if (arr[mid] < target) lo = mid + 1;\n  else hi = mid - 1;\n}\nreturn -1;",
    more: "Classic bugs: `lo < hi` vs `lo <= hi`, and forgetting the +1/-1 (infinite loop).\nA million items takes only about 20 steps.\nIt also works on \"answers\": find the smallest X that works, when bigger X always works too.",
    link: { url: "https://en.wikipedia.org/wiki/Binary_search", label: "Wikipedia: Binary search" }
  },
  {
    id: "cs-git-merge-rebase",
    deck: "CS basics",
    added: "2026-12-30",
    q: "git merge vs rebase?",
    a: "Merge: joins two branches with a merge commit; keeps history exactly as it happened.\nRebase: replays your commits on top of the other branch, giving a straight line of history, but rewrites your commits (new hashes).\nNever rebase commits other people already pulled.",
    more: "After rebasing a branch you already pushed, you need `git push --force-with-lease` (safer than --force: it refuses if someone else pushed).\nSquash merge: all of a PR's commits become one commit on main.",
    link: { url: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing", label: "Pro Git: Rebasing" }
  },
  {
    id: "hash-o1-buckets",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "Why is hash map lookup ~O(1)?",
    a: "The key is hashed straight to a bucket index (hash % capacity), so it doesn't search.\nAverage O(1); worst case O(n) if all keys collide into one bucket."
  },
  {
    id: "hash-count-as-you-go",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "Count-as-you-go template in TS?",
    a: "Add first, THEN compare to k.",
    code: "const n = (map.get(key) ?? 0) + 1;\nmap.set(key, n);\nif (n === k) return ...;"
  },
  {
    id: "hash-add-then-compare",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "Why \"add first, then compare\"?",
    a: "Checking before adding forces k-1 / k-2 comparisons and misses edge cases (k = 1 was never detected)."
  },
  {
    id: "hash-plus-equals-bug",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "`x += (x || 0) + qty`: what's wrong?",
    a: "`+=` already adds x, so it's x + x + qty. First time: undefined + … = NaN.\nUse plain `=`: `x = (x ?? 0) + qty`."
  },
  {
    id: "js-nullish-vs-or-default",
    deck: "JS / Node",
    added: "2026-12-30",
    q: "`??` vs `||` for defaults?",
    a: "`??` replaces only null/undefined. `||` also replaces 0, '' and NaN.\nUse `??` for \"default only if missing\" (e.g. qty 0 must stay 0)."
  },
  {
    id: "hash-set-of-objects",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "Why does `new Set<Customer>()` overcount when every order has a new customer object?",
    a: "Set/Map compare objects by reference, not contents: `{id:\"c1\"} !== {id:\"c1\"}`.\nKey by the primitive id string instead."
  },
  {
    id: "hash-safe-nested-lookup",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "Safe nested lookup that returns 0 when missing?",
    a: "`map.get(customerId)?.get(sku) ?? 0`\n(or `obj[id]?.[sku] ?? 0` for Records)"
  },
  {
    id: "hash-map-over-record",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "Map vs plain object (Record) for algorithm work?",
    a: "Prefer Map: any key type, `.has()`, `.size`, insertion order, no clashes with keys like \"__proto__\"."
  },
  {
    id: "hash-review-question",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "Key question when reviewing hash map code?",
    a: "What does this lookup return when the key is missing, or isn't the \"same\" key?"
  },
  {
    id: "hash-nested-shape",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "How to stop nested objects/maps confusing you?",
    a: "Write the shape out with real values (c1 → { A: 3, B: 0 }), and pull each level into a named variable (one lookup per line)."
  },
  {
    id: "ts-return-null-after-loop",
    deck: "TypeScript",
    added: "2026-12-30",
    q: "You `return` from inside a loop. What do you need after the loop?",
    a: "A return for \"not found\" (e.g. `return null`).\nOtherwise the function falls off the end and returns undefined. TS error 2366: \"Function lacks ending return statement\"."
  },
  {
    id: "hash-reach-at-least-k",
    deck: "Hash maps",
    added: "2026-12-30",
    q: "Totals jump by qty (2, 5…). Check `=== k` or `>= k`?",
    a: "`>= k`: a jump can skip past k exactly.\nIt still fires only once if you return on the first hit."
  },
  {
    id: "habit-run-all-examples",
    deck: "Interview",
    added: "2026-12-30",
    q: "Before saying \"done\" in a coding test?",
    a: "Run ALL given examples, plus edge cases: k = 1, nobody qualifies, empty input, zero values, duplicates."
  }
];
