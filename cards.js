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
    code: "// O(n + m)\nfor (const u of users) byId.set(u.id, u);\nfor (const o of orders) byId.get(o.userId);\n\n// O(n × m)\nfor (const o of orders) users.find(u => u.id === o.userId);"
  },
  {
    id: "bigo-find-vs-map",
    deck: "Big O",
    added: "2026-12-28",
    q: "Why is `users.find(...)` inside a loop slow, and what's the fix?",
    a: "`find` scans the whole array every time: O(m) per lookup, O(n × m) in the loop.\nFix: build a Map once (O(m)), then each `map.get` is O(1). Total O(n + m)."
  },
  {
    id: "bigo-drop-constants",
    deck: "Big O",
    added: "2026-12-28",
    q: "What's the difference between O(2n), O(n²) and O(2ⁿ)?",
    a: "O(2n) = two passes = n + n. Big O drops the 2, so it's O(n).\nO(n²) = n × n, a loop inside a loop. Never dropped.\nO(2ⁿ) = 2 multiplied by itself n times (brute force over every combination). Far worse.\nn = 1,000: 2n = 2,000; n² = 1,000,000."
  },
  {
    id: "bigo-halving",
    deck: "Big O",
    added: "2026-12-28",
    q: "`i += 2` vs `n = n / 2` in a loop: which is O(n), which is O(log n)?",
    a: "Counter moves up by a fixed step (i++, i += 2, even stopping at n / 2) → O(n).\nWhat's left is cut in HALF every round → O(log n).\nn = 1,000: n / 2 = 500 steps vs about 10 rounds.",
    code: "for (let i = 0; i < n; i += 2) {}      // O(n)\nwhile (n > 1) n = Math.floor(n / 2);   // O(log n)"
  },
  {
    id: "bigo-binary-not-n-over-2",
    deck: "Big O",
    added: "2026-12-28",
    q: "Is binary search O(n / 2)?",
    a: "No. It halves once PER ROUND, again and again: n → n/2 → n/4 → … → 1.\nThe work is HOW MANY TIMES you can halve until 1 is left = log n.\n1,000 → about 10 rounds. 1,000,000 → about 20."
  },
  {
    id: "bigo-sort",
    deck: "Big O",
    added: "2026-12-28",
    q: "What's the Big O of `arr.sort(...)` followed by one loop over arr?",
    a: "sort is O(n log n) even though you can't see a loop. The loop after it is O(n).\nSide by side → add: n log n + n → keep the biggest → O(n log n).\nIf the loop is over a DIFFERENT list (m items): O(n log n + m)."
  },
  {
    id: "bigo-stack-amortized",
    deck: "Big O",
    added: "2026-12-28",
    q: "A `while` that pops from a stack, inside a `for` over n items: why is it O(n), not O(n²)?",
    a: "Count the total over the whole run, not per round. Each item is pushed once and popped at most once → at most 2n operations → O(n).\nOne round can pop a lot, but then other rounds pop nothing."
  },
  {
    id: "bigo-space",
    deck: "Big O",
    added: "2026-12-28",
    q: "How do you work out space complexity?",
    a: "Count only the NEW memory your code creates. The input doesn't count.\nMap of m users → O(m). `orders.map(...)` returns a new array → O(n). A running sum or a loop variable → O(1)."
  },

  // ---------- Stacks ----------
  {
    id: "stack-basics",
    deck: "Stacks",
    added: "2026-12-28",
    q: "What is a stack, and which array methods do you use for one in JS?",
    a: "Last in, first out (LIFO), like a pile of plates or Ctrl+Z.\npush(x) adds to the end, pop() removes and returns the last item. Both O(1).\nPeek = arr[arr.length - 1].\nshift() works on the FRONT: O(n), and that makes it a queue, not a stack."
  },
  {
    id: "stack-monotonic-template",
    deck: "Stacks",
    added: "2026-12-28",
    q: "Write the monotonic stack template for 'next greater element'.",
    a: "The stack holds INDEXES of items still waiting for their answer. When a bigger value arrives, pop and record. Then push the current index. Leftovers keep the default.",
    code: "for (let i = 0; i < nums.length; i++) {\n  while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {\n    const j = stack.pop()!;\n    ans[j] = nums[i];   // or i - j, or i\n  }\n  stack.push(i);\n}"
  },
  {
    id: "stack-strict-vs-equal",
    deck: "Stacks",
    added: "2026-12-28",
    q: "In the monotonic stack, `<` or `<=`, and why push indexes?",
    a: "For 'strictly bigger', pop only on `<`, so equal values keep waiting ([5, 5, 5] → no answers).\nPush indexes, not values: from an index you can read the value AND compute a distance (i - j)."
  },

  // ---------- Problems ----------
  {
    id: "lc739-days-until-busier",
    deck: "Problems",
    added: "2026-12-28",
    q: "Days until a busier day (LeetCode 739, Daily Temperatures): key idea and Big O?",
    a: "Stack of days still waiting for a busier day. When today is busier than the top, pop it and write today - day. Push today.\nTime O(n), space O(n).",
    code: "[30, 32, 31, 29, 35, 33] → [1, 3, 2, 1, 0, 0]"
  },
  {
    id: "lc496-next-greater",
    deck: "Problems",
    added: "2026-12-28",
    q: "Next Greater Element I (LeetCode 496): key idea and Big O?",
    a: "Walk nums2 with the monotonic stack. When a bigger number arrives, pop and record map.set(popped, current). Then answer each x in nums1 with map.get(x) ?? -1.\nO(n) instead of the O(n²) double loop."
  },
  {
    id: "lc1-two-sum",
    deck: "Problems",
    added: "2026-12-28",
    q: "Two Sum (LeetCode 1): key idea and Big O?",
    a: "Map of numbers seen so far: value → index. For each num, check whether target − num is already in the Map. If yes, done. If not, store num.\nCheck BEFORE storing, so you don't use the same element twice.\nO(n) vs the O(n²) check-every-pair version."
  },
  {
    id: "lc88-merge-sorted",
    deck: "Problems",
    added: "2026-12-28",
    q: "Merge Sorted Array (LeetCode 88): key idea and Big O?",
    a: "Fill `a` from the BACK. Pointers at a's last real number (m - 1), b's last number (n - 1), and the last slot (m + n - 1). Write the bigger one into the slot and move left. Stop when b runs out.\nFilling from the front overwrites a's numbers.\nO(m + n), no copy."
  },
  {
    id: "lc215-kth-largest",
    deck: "Problems",
    added: "2026-12-28",
    q: "Kth Largest Element (LeetCode 215): simple answer and the trap?",
    a: "Sort descending, return index k − 1. O(n log n).\nTrap: plain .sort() sorts numbers as TEXT ([10, 9, 1] → [1, 10, 9]). Always pass a comparator.\nMention a heap as the faster idea.",
    code: "nums.sort((a, b) => b - a)[k - 1]"
  },
  {
    id: "lc162-find-peak",
    deck: "Problems",
    added: "2026-12-28",
    q: "Find Peak Element (LeetCode 162), O(log n): what do you compare at mid?",
    a: "There's no target: you walk UPHILL. Compare nums[mid] with nums[mid + 1].\nRight neighbour bigger → peak is on the right: lo = mid + 1.\nOtherwise → peak at mid or left: hi = mid.\nStop when lo === hi. The edges count as minus infinity, so climbing always reaches a peak.",
    code: "let lo = 0, hi = nums.length - 1;\nwhile (lo < hi) {\n  const mid = Math.floor((lo + hi) / 2);\n  if (nums[mid] < nums[mid + 1]) lo = mid + 1;\n  else hi = mid;\n}\nreturn lo;"
  },

  // ---------- JavaScript / Node ----------
  {
    id: "node-event-loop",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "Explain the Node.js event loop in 30 seconds.",
    a: "Node runs JS on one thread. Slow work (DB, files, network, timers) is handed off, so Node doesn't wait. When it finishes, its callback goes into a queue. The event loop runs the next queued callback whenever the call stack is empty.\nPromise callbacks (microtasks) run right after the current code. Timers and I/O (macrotasks) run after that."
  },
  {
    id: "node-what-prints",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "What does this print?",
    a: "A D C B.\nNormal code first (A, D), then microtasks (the promise → C), then macrotasks (the timer → B). setTimeout(…, 0) means 'after everything already waiting', not 'now'.",
    code: "console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');"
  },
  {
    id: "node-nexttick",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "Where does process.nextTick run compared with promises and setTimeout?",
    a: "Before promise microtasks. Order: normal code → process.nextTick → promise .then / after await → setTimeout / I/O.\nRarely needed in app code."
  },
  {
    id: "node-blocking",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "What happens if you block the event loop, and how do you fix it?",
    a: "Every other request waits, because there's only one JS thread. Examples: a huge synchronous loop, or JSON.parse on a giant payload.\nFix: move CPU-heavy work to a worker thread or a background job."
  },
  {
    id: "node-single-thread",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "Is Node single-threaded?",
    a: "Your JavaScript runs on one thread. Under the hood, Node (libuv) uses a thread pool for things like file I/O, DNS and crypto."
  },
  {
    id: "js-vs-react",
    deck: "JS / Node",
    added: "2026-12-29",
    q: "What's the difference between JavaScript and React?",
    a: "JavaScript is the programming language. React is a UI library written in JavaScript: you build the UI from components, and React updates the DOM when state changes."
  },

  // ---------- Interview ----------
  {
    id: "habit-live-coding",
    deck: "Interview",
    added: "2026-12-28",
    q: "Live coding: what do you do before typing any code?",
    a: "1. Restate the problem in one sentence.\n2. Trace example 1 by hand.\n3. Say the brute force and its Big O.\n4. Say the better idea and its Big O.\n5. Check the edge cases: empty, one element, all equal, big input.\nIf stuck, think out loud rather than going silent."
  },
  {
    id: "puzzle-pirates",
    deck: "Interview",
    added: "2026-12-28",
    q: "Five pirates split 100 coins; the proposal passes if at least half agree. What does the most senior pirate propose?",
    a: "98, 0, 1, 0, 1 (most senior first). Work backwards from 1 pirate, then 2, then 3: the senior pirate buys the votes of the pirates who would get nothing in the next round, with 1 coin each."
  }
];
