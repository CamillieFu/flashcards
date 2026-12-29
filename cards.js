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
    code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');",
    more: "Step by step: A prints. setTimeout schedules B as a macrotask. The promise schedules C as a microtask. D prints. The current code is finished, so ALL microtasks run (C). Only then does the next macrotask run (B).\nCode after `await` counts as a microtask too.",
    link: { url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide", label: "MDN: Using microtasks" }
  },
  {
    id: "node-nexttick",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "Where does process.nextTick run compared with promises and setTimeout?",
    a: "Before promise microtasks. Order: normal code → process.nextTick → promise .then / after await → setTimeout / I/O.\nRarely needed in app code.",
    more: "process.nextTick is Node-only. Its queue is emptied before the promise queue, every time the current operation finishes.\nIf nextTick callbacks keep scheduling more nextTicks, nothing else ever runs: it can starve I/O.\nIn app code, prefer queueMicrotask or a promise.",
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
    a: "Your JavaScript runs on one thread. Under the hood, Node (libuv) uses a thread pool for things like file I/O, DNS and crypto.",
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
    deck: "OOP",
    added: "2026-12-29",
    q: "In TypeScript, interface vs class?",
    a: "An interface only describes a shape. It's type checking only and disappears when compiled.\nA class is real runtime code: a constructor, methods, `new`. A class can `implements` an interface.\nUse `type` for unions like \"a\" | \"b\".",
    more: "TypeScript checks shapes, not names (structural typing): any object with the right properties fits an interface, even if it never says `implements`.\nInterfaces can be extended and merged. `type` can also describe unions, tuples and mapped types.\nBecause interfaces disappear at runtime, you can't check `x instanceof SomeInterface`.",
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
    deck: "JS / Node",
    added: "2026-12-29",
    q: "useMemo vs useCallback?",
    a: "useMemo caches a VALUE (computed result).\nuseCallback caches a FUNCTION (same reference between renders, so memoized children don't re-render)."
  },
  {
    id: "oop-instance-vs-inheritance",
    deck: "OOP",
    added: "2026-12-29",
    q: "Instance vs inheritance?",
    a: "Instance = object made from a class (new X()).\nInheritance = new class based on another (class B extends A), can add/override."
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
  }
];
