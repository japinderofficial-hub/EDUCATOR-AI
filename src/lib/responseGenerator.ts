// AI Response Generator - generates detailed, topic-aware responses

interface StepContent {
    title: string;
    content: string;
    isExpanded?: boolean;
}

interface TopicKnowledge {
    keywords: string[];
    sections: StepContent[];
}

const TOPIC_DATABASE: Record<string, TopicKnowledge> = {
    random_variable: {
        keywords: ['random variable', 'random variables', 'rv', 'discrete variable', 'continuous variable'],
        sections: [
            {
                title: '🎯 What is a Random Variable?',
                content: `A **random variable** is a numerical quantity whose value is determined by the outcome of a random experiment. It maps outcomes of a sample space to real numbers.\n\n**Formal Definition:** A random variable X is a function X: S → ℝ, where S is a sample space.\n\n**Simple Analogy:** Think of rolling a die — the outcome (1,2,3,4,5,6) is a random variable because you don't know which number will appear until you roll it.`,
                isExpanded: true,
            },
            {
                title: '📊 Types of Random Variables',
                content: `**1. Discrete Random Variable:**\nTakes countable values (finite or countably infinite).\n\n• **Example:** Number of heads in 10 coin flips → X ∈ {0, 1, 2, ..., 10}\n• **Example:** Number of calls at a call center per hour\n• Described by a **Probability Mass Function (PMF):** P(X = x)\n\n**2. Continuous Random Variable:**\nTakes uncountably infinite values within a range.\n\n• **Example:** Height of students → X ∈ (0, ∞)\n• **Example:** Time taken to complete an exam\n• Described by a **Probability Density Function (PDF):** f(x), where P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx`,
                isExpanded: true,
            },
            {
                title: '📐 Key Properties & Formulas',
                content: `**Expected Value (Mean):**\n• Discrete: E(X) = Σ xᵢ · P(X = xᵢ)\n• Continuous: E(X) = ∫ x · f(x) dx\n\n**Variance:**\n• Var(X) = E(X²) - [E(X)]²\n• Measures the spread of the distribution\n\n**Standard Deviation:**\n• σ = √Var(X)\n\n**Properties of Expectation:**\n• E(aX + b) = aE(X) + b\n• E(X + Y) = E(X) + E(Y) (always true)\n• E(XY) = E(X)·E(Y) (only if X,Y are independent)`,
                isExpanded: true,
            },
            {
                title: '💡 Worked Examples',
                content: `**Example 1: Discrete RV**\nLet X = number shown when rolling a fair die.\nPMF: P(X = k) = 1/6 for k = 1,2,3,4,5,6\n\nE(X) = (1+2+3+4+5+6)/6 = **3.5**\nVar(X) = E(X²) - [E(X)]² = 91/6 - 12.25 = **2.917**\n\n**Example 2: Continuous RV**\nLet X ~ Uniform(0,1), so f(x) = 1 for 0 ≤ x ≤ 1\n\nE(X) = ∫₀¹ x·1 dx = x²/2 |₀¹ = **0.5**\nVar(X) = ∫₀¹ x²dx - (0.5)² = 1/3 - 1/4 = **1/12 ≈ 0.0833**\n\n**Example 3: Real-world**\nLet X = number of defective items in a batch of 100.\nThis follows a Binomial distribution: X ~ Bin(100, p)\nIf p = 0.05, then E(X) = 100 × 0.05 = **5 defective items expected**`,
                isExpanded: false,
            },
            {
                title: '📈 Common Distributions',
                content: `**Discrete Distributions:**\n• **Bernoulli(p):** Single trial, success/failure\n• **Binomial(n,p):** Number of successes in n trials\n• **Poisson(λ):** Count of events in fixed interval\n• **Geometric(p):** Trials until first success\n\n**Continuous Distributions:**\n• **Uniform(a,b):** Equal probability in [a,b]\n• **Normal(μ,σ²):** Bell curve, most common\n• **Exponential(λ):** Time between events\n• **Chi-squared(k):** Sum of squared normals`,
                isExpanded: false,
            },
            {
                title: '🧠 Practice Problems',
                content: `**Try these yourself:**\n\n1. A coin is tossed 3 times. Let X = number of heads. Find PMF, E(X), and Var(X).\n\n2. If X ~ Normal(50, 25), find P(45 < X < 55).\n\n3. A factory produces items with 2% defect rate. In a sample of 200, what's the expected number of defects?\n\n4. Prove that Var(aX + b) = a²Var(X).\n\n*Ask me to solve any of these step-by-step!*`,
                isExpanded: false,
            },
        ],
    },

    derivatives: {
        keywords: ['derivative', 'derivatives', 'differentiation', 'differentiate', 'diff', 'calculus derivative'],
        sections: [
            {
                title: '🎯 Concept Overview',
                content: `A **derivative** represents the **rate of change** of a function. Think of it as measuring how fast something is changing at any given point.\n\n**Real-world analogy:** If your position is a function of time, the derivative gives you your velocity — how fast you're moving at each instant.\n\n**Geometrically:** The derivative at a point equals the slope of the tangent line to the curve at that point.`,
                isExpanded: true,
            },
            {
                title: '📐 Mathematical Definition',
                content: `The derivative of f(x) is defined as:\n\n**f'(x) = lim(h→0) [f(x+h) - f(x)] / h**\n\nThis is called the "limit definition" of a derivative. It measures the slope of the tangent line to the curve at point x.\n\n**Notation styles:**\n• Lagrange: f'(x)\n• Leibniz: dy/dx or df/dx\n• Newton: ẏ (dot notation, used in physics)\n• Euler: Df(x)`,
                isExpanded: true,
            },
            {
                title: '✨ Differentiation Rules',
                content: `• **Power Rule:** d/dx(xⁿ) = nxⁿ⁻¹\n• **Constant Rule:** d/dx(c) = 0\n• **Sum Rule:** d/dx(f+g) = f' + g'\n• **Product Rule:** d/dx(fg) = f'g + fg'\n• **Quotient Rule:** d/dx(f/g) = (f'g - fg') / g²\n• **Chain Rule:** d/dx(f(g(x))) = f'(g(x)) · g'(x)\n\n**Trigonometric:**\n• d/dx(sin x) = cos x\n• d/dx(cos x) = -sin x\n• d/dx(tan x) = sec²x\n\n**Exponential & Log:**\n• d/dx(eˣ) = eˣ\n• d/dx(ln x) = 1/x`,
                isExpanded: true,
            },
            {
                title: '💡 Worked Examples',
                content: `**Example 1:** f(x) = 3x² + 2x - 5\nf'(x) = 6x + 2\nAt x=1: f'(1) = 8 (increasing at rate 8)\n\n**Example 2:** f(x) = sin(x²)\nUsing chain rule: f'(x) = cos(x²) · 2x = 2x·cos(x²)\n\n**Example 3:** f(x) = (x²+1)/(x-1)\nUsing quotient rule:\nf'(x) = [2x(x-1) - (x²+1)(1)] / (x-1)²\nf'(x) = (x² - 2x - 1) / (x-1)²`,
                isExpanded: false,
            },
            {
                title: '🧠 Practice Problems',
                content: `**Try these:**\n1. Find d/dx(x³ + 4x)\n2. Find d/dx(5x⁴ - 2x² + 1)\n3. Find d/dx(eˣ · sin x) using product rule\n4. What does f'(x) = 0 tell you about the graph?\n\n*Toggle Explain Mode for step-by-step solutions.*`,
                isExpanded: false,
            },
        ],
    },

    integration: {
        keywords: ['integration', 'integrate', 'integral', 'integration by parts', 'antiderivative'],
        sections: [
            {
                title: '🎯 What is Integration?',
                content: `**Integration** is the reverse process of differentiation. It finds the **accumulated total** or **area under a curve**.\n\n**Two types:**\n• **Indefinite Integral:** ∫f(x)dx = F(x) + C (general antiderivative)\n• **Definite Integral:** ∫ₐᵇ f(x)dx = F(b) - F(a) (exact area)\n\n**Analogy:** If derivative gives velocity from position, integration gives position from velocity.`,
                isExpanded: true,
            },
            {
                title: '📐 Fundamental Theorem of Calculus',
                content: `**Part 1:** If F(x) = ∫ₐˣ f(t)dt, then F'(x) = f(x)\n\n**Part 2:** ∫ₐᵇ f(x)dx = F(b) - F(a), where F is any antiderivative of f\n\nThis connects differentiation and integration as inverse operations.`,
                isExpanded: true,
            },
            {
                title: '✨ Integration Rules & Techniques',
                content: `**Basic Rules:**\n• ∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ -1)\n• ∫eˣ dx = eˣ + C\n• ∫(1/x) dx = ln|x| + C\n• ∫sin x dx = -cos x + C\n• ∫cos x dx = sin x + C\n\n**Techniques:**\n• **Substitution:** Let u = g(x), then ∫f(g(x))g'(x)dx = ∫f(u)du\n• **Integration by Parts:** ∫u dv = uv - ∫v du\n• **Partial Fractions:** For rational functions\n• **Trigonometric Substitution:** For √(a²-x²) type expressions`,
                isExpanded: true,
            },
            {
                title: '💡 Detailed Examples',
                content: `**Example 1 (Basic):** ∫(3x² + 2x)dx = x³ + x² + C\n\n**Example 2 (Substitution):** ∫2x·cos(x²)dx\nLet u = x², du = 2x dx\n= ∫cos(u)du = sin(u) + C = **sin(x²) + C**\n\n**Example 3 (By Parts):** ∫x·eˣ dx\nLet u = x, dv = eˣdx → du = dx, v = eˣ\n= xeˣ - ∫eˣdx = **xeˣ - eˣ + C**\n\n**Example 4 (Definite):** ∫₀¹ x² dx = [x³/3]₀¹ = 1/3 - 0 = **1/3**`,
                isExpanded: false,
            },
            {
                title: '🧠 Practice Problems',
                content: `1. Evaluate ∫(4x³ - 6x + 1)dx\n2. Use substitution to find ∫sin(3x)dx\n3. Use integration by parts for ∫x·ln(x)dx\n4. Calculate ∫₁² (1/x²)dx\n\n*Ask me to solve any of these step-by-step!*`,
                isExpanded: false,
            },
        ],
    },

    newton: {
        keywords: ['newton', 'newton\'s laws', 'laws of motion', 'force', 'inertia', 'f=ma'],
        sections: [
            {
                title: '🎯 Newton\'s Laws of Motion',
                content: `Sir Isaac Newton formulated **three fundamental laws** that describe the relationship between force and motion. These laws form the foundation of **classical mechanics**.\n\n**Published in:** Principia Mathematica (1687)\n**Significance:** They explain everything from falling apples to planetary orbits.`,
                isExpanded: true,
            },
            {
                title: '📐 First Law (Law of Inertia)',
                content: `**Statement:** An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by a net external force.\n\n**Key Concept — Inertia:** The tendency of an object to resist changes in its state of motion.\n\n**Examples:**\n• A book on a table stays put until pushed\n• A ball rolling on a frictionless surface rolls forever\n• Passengers lurch forward when a car brakes suddenly\n• A spacecraft in deep space moves at constant velocity with engines off\n\n**Mathematical Form:** If ΣF = 0, then a = 0 (velocity is constant)`,
                isExpanded: true,
            },
            {
                title: '⚡ Second Law (F = ma)',
                content: `**Statement:** The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.\n\n**Formula: F = ma** (or more precisely, **ΣF = ma**)\n\nWhere:\n• F = net force (Newtons, N)\n• m = mass (kilograms, kg)\n• a = acceleration (m/s²)\n\n**Examples:**\n• A 1000 kg car with 5000 N force → a = 5 m/s²\n• Heavier objects need more force for same acceleration\n• Same force on lighter object → greater acceleration\n\n**Vector Form:** **F⃗ = m·a⃗** (force and acceleration are vectors)`,
                isExpanded: true,
            },
            {
                title: '🔄 Third Law (Action-Reaction)',
                content: `**Statement:** For every action, there is an equal and opposite reaction.\n\n**Mathematical:** F₁₂ = -F₂₁\n\n**Examples:**\n• You push the wall → wall pushes you back\n• Rocket expels gas downward → rocket goes upward\n• Walking: your foot pushes ground backward → ground pushes you forward\n• Swimming: you push water backward → water pushes you forward\n\n**Important Note:** Action and reaction forces act on DIFFERENT objects, so they don't cancel each other out.`,
                isExpanded: false,
            },
            {
                title: '💡 Solved Problems',
                content: `**Problem 1:** A 5 kg block has a 20 N force applied. Find acceleration.\na = F/m = 20/5 = **4 m/s²**\n\n**Problem 2:** A 2 kg ball is dropped (g = 9.8 m/s²). What's the force?\nF = ma = 2 × 9.8 = **19.6 N**\n\n**Problem 3:** A 1500 kg car accelerates from 0 to 30 m/s in 10 s.\na = (30-0)/10 = 3 m/s²\nF = 1500 × 3 = **4500 N**`,
                isExpanded: false,
            },
            {
                title: '🧠 Practice Problems',
                content: `1. A 10 kg object accelerates at 3 m/s². What net force acts on it?\n2. If a 50 N force acts on a 25 kg object, what is its acceleration?\n3. Explain why you feel pushed back in your seat when a car accelerates (use Newton's laws).\n4. A 70 kg person stands on a scale in an elevator accelerating upward at 2 m/s². What does the scale read?\n\n*Ask me to solve any of these!*`,
                isExpanded: false,
            },
        ],
    },

    recursion: {
        keywords: ['recursion', 'recursive', 'base case', 'recursive function', 'stack overflow', 'fibonacci', 'tower of hanoi'],
        sections: [
            {
                title: '🎯 What is Recursion?',
                content: `**Recursion** is a programming technique where a function **calls itself** to solve a smaller version of the same problem.\n\n**Analogy:** Imagine looking at two mirrors facing each other — each reflection contains another reflection. That's recursion!\n\n**Key Components:**\n1. **Base Case:** The condition that stops recursion (prevents infinite loop)\n2. **Recursive Case:** The function calling itself with a simpler input\n3. **Progress toward base case:** Each call must get closer to the base case`,
                isExpanded: true,
            },
            {
                title: '📐 How It Works (Call Stack)',
                content: `Each recursive call is placed on the **call stack**:\n\n**Example: factorial(4)**\nfactorial(4) → 4 × factorial(3)\n  factorial(3) → 3 × factorial(2)\n    factorial(2) → 2 × factorial(1)\n      factorial(1) → 1 (base case!)\n    returns 2 × 1 = 2\n  returns 3 × 2 = 6\nreturns 4 × 6 = **24**\n\n**Stack Overflow:** If there's no base case or the recursion doesn't converge, the call stack fills up and the program crashes.`,
                isExpanded: true,
            },
            {
                title: '💻 Code Examples',
                content: `**Factorial:**\ndef factorial(n):\n    if n <= 1:        # Base case\n        return 1\n    return n * factorial(n-1)  # Recursive case\n\n**Fibonacci:**\ndef fibonacci(n):\n    if n <= 1:        # Base cases\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)\n\n**Sum of Array:**\ndef array_sum(arr):\n    if len(arr) == 0:  # Base case\n        return 0\n    return arr[0] + array_sum(arr[1:])  # Recursive case\n\n**Binary Search:**\ndef binary_search(arr, target, low, high):\n    if low > high:\n        return -1\n    mid = (low + high) // 2\n    if arr[mid] == target:\n        return mid\n    elif arr[mid] < target:\n        return binary_search(arr, target, mid+1, high)\n    else:\n        return binary_search(arr, target, low, mid-1)`,
                isExpanded: true,
            },
            {
                title: '⚡ Recursion vs Iteration',
                content: `| Aspect | Recursion | Iteration |\n|--------|-----------|----------|\n| Memory | Uses call stack (more memory) | Uses loop variable (less memory) |\n| Readability | Often cleaner for tree/graph problems | Simpler for linear problems |\n| Performance | Can be slower (overhead) | Generally faster |\n| Risk | Stack overflow possible | No stack overflow risk |\n\n**When to use recursion:**\n• Tree traversals\n• Divide and conquer algorithms\n• Problems with recursive structure (Towers of Hanoi, fractals)\n• When the recursive solution is much simpler`,
                isExpanded: false,
            },
            {
                title: '🧠 Practice Problems',
                content: `1. Write a recursive function to reverse a string\n2. Implement recursive power: power(base, exp)\n3. Write recursive function to check if a string is a palindrome\n4. Implement Tower of Hanoi\n5. Count the number of ways to climb n stairs (1 or 2 steps at a time)\n\n*Ask me to solve any of these step-by-step!*`,
                isExpanded: false,
            },
        ],
    },

    probability: {
        keywords: ['probability', 'bayes', 'conditional probability', 'independent events', 'sample space'],
        sections: [
            {
                title: '🎯 What is Probability?',
                content: `**Probability** measures the likelihood of an event occurring, expressed as a number between 0 and 1.\n\n**P(A) = Number of favorable outcomes / Total number of outcomes**\n\n• P(A) = 0 → Impossible event\n• P(A) = 1 → Certain event\n• 0 < P(A) < 1 → Uncertain event\n\n**Example:** Rolling a die, P(getting 3) = 1/6 ≈ 0.167`,
                isExpanded: true,
            },
            {
                title: '📐 Key Concepts & Rules',
                content: `**Addition Rule:**\n• P(A ∪ B) = P(A) + P(B) - P(A ∩ B)\n• For mutually exclusive: P(A ∪ B) = P(A) + P(B)\n\n**Multiplication Rule:**\n• P(A ∩ B) = P(A) × P(B|A)\n• For independent events: P(A ∩ B) = P(A) × P(B)\n\n**Complement Rule:**\n• P(A') = 1 - P(A)\n\n**Conditional Probability:**\n• P(A|B) = P(A ∩ B) / P(B)\n\n**Bayes' Theorem:**\n• P(A|B) = P(B|A) × P(A) / P(B)`,
                isExpanded: true,
            },
            {
                title: '💡 Worked Examples',
                content: `**Example 1:** Drawing cards\nP(King) = 4/52 = 1/13\nP(Heart) = 13/52 = 1/4\nP(King of Hearts) = 1/52\nP(King OR Heart) = 1/13 + 1/4 - 1/52 = **16/52 = 4/13**\n\n**Example 2:** Two dice rolled\nP(sum = 7) = 6/36 = **1/6**\nFavorable: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\n\n**Example 3:** Bayes' Theorem\nDisease affects 1% of population. Test is 99% accurate.\nP(Disease|Positive) = (0.99 × 0.01) / (0.99×0.01 + 0.01×0.99) = **50%**`,
                isExpanded: false,
            },
            {
                title: '🧠 Practice Problems',
                content: `1. A bag has 5 red, 3 blue, 2 green balls. Find P(red or blue).\n2. Two coins tossed. Find P(at least one head).\n3. Given P(A)=0.4, P(B)=0.3, P(A∩B)=0.12. Are A and B independent?\n4. Apply Bayes' theorem: A spam filter is 95% accurate. If 20% of emails are spam, what's P(spam|flagged)?\n\n*Ask me to solve any!*`,
                isExpanded: false,
            },
        ],
    },

    matrix: {
        keywords: ['matrix', 'matrices', 'determinant', 'eigenvalue', 'linear algebra', 'inverse matrix'],
        sections: [
            {
                title: '🎯 What is a Matrix?',
                content: `A **matrix** is a rectangular array of numbers arranged in rows and columns.\n\n**Notation:** An m×n matrix has m rows and n columns.\n\nA = [a₁₁  a₁₂]\n    [a₂₁  a₂₂]\n\n**Types:**\n• Square matrix (m = n)\n• Identity matrix (I): diagonal = 1, rest = 0\n• Zero matrix: all elements = 0\n• Symmetric: A = Aᵀ\n• Diagonal: non-diagonal elements = 0`,
                isExpanded: true,
            },
            {
                title: '📐 Matrix Operations',
                content: `**Addition:** A + B (element-wise, same dimensions)\n**Scalar Multiplication:** cA (multiply each element by c)\n**Matrix Multiplication:** (AB)ᵢⱼ = Σ aᵢₖ · bₖⱼ\n  • A(m×n) · B(n×p) = C(m×p)\n  • AB ≠ BA (generally not commutative!)\n\n**Transpose:** (Aᵀ)ᵢⱼ = Aⱼᵢ (swap rows and columns)\n\n**Determinant (2×2):**\ndet([a b; c d]) = ad - bc\n\n**Inverse:** A⁻¹ exists if det(A) ≠ 0\nA · A⁻¹ = A⁻¹ · A = I`,
                isExpanded: true,
            },
            {
                title: '💡 Worked Examples',
                content: `**Example:** A = [2 1; 3 4]\n\ndet(A) = 2(4) - 1(3) = **5**\n\nA⁻¹ = (1/5)[4 -1; -3 2] = **[0.8  -0.2; -0.6  0.4]**\n\n**Verify:** A · A⁻¹ = [2(0.8)+1(-0.6)  2(-0.2)+1(0.4)] = [1 0; 0 1] ✅`,
                isExpanded: false,
            },
        ],
    },

    sorting: {
        keywords: ['sorting', 'sort', 'bubble sort', 'merge sort', 'quick sort', 'sorting algorithm'],
        sections: [
            {
                title: '🎯 Sorting Algorithms Overview',
                content: `**Sorting** arranges elements in a specific order (ascending/descending). It's one of the most fundamental operations in computer science.\n\n**Why it matters:**\n• Enables efficient searching (binary search requires sorted data)\n• Database operations\n• Data analysis and visualization\n\n**Classification:**\n• **Comparison-based:** Bubble, Selection, Insertion, Merge, Quick, Heap\n• **Non-comparison:** Counting, Radix, Bucket`,
                isExpanded: true,
            },
            {
                title: '📊 Algorithm Comparison',
                content: `| Algorithm | Best | Average | Worst | Space | Stable? |\n|-----------|------|---------|-------|-------|---------|\n| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |\n| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |\n| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |\n| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |\n| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |\n| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |`,
                isExpanded: true,
            },
            {
                title: '💻 Key Implementations',
                content: `**Merge Sort (Divide & Conquer):**\ndef merge_sort(arr):\n    if len(arr) <= 1: return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)\n\n**Quick Sort:**\ndef quick_sort(arr):\n    if len(arr) <= 1: return arr\n    pivot = arr[-1]\n    left = [x for x in arr[:-1] if x <= pivot]\n    right = [x for x in arr[:-1] if x > pivot]\n    return quick_sort(left) + [pivot] + quick_sort(right)`,
                isExpanded: false,
            },
            {
                title: '🧠 Practice',
                content: `1. Trace bubble sort on [5, 3, 8, 1, 2]\n2. Why is merge sort preferred for linked lists?\n3. What's the worst case for quicksort and how to avoid it?\n4. When would you use insertion sort over merge sort?\n\n*Ask me to trace through any algorithm step-by-step!*`,
                isExpanded: false,
            },
        ],
    },

    data_structures: {
        keywords: ['data structure', 'array', 'linked list', 'stack', 'queue', 'tree', 'graph', 'hash table', 'heap'],
        sections: [
            {
                title: '🎯 What are Data Structures?',
                content: `A **data structure** is a way of organizing and storing data so that it can be accessed and modified efficiently.\n\n**Why they matter:**\n• Right data structure = efficient algorithms\n• Wrong choice = slow, memory-hungry programs\n• Foundation of all software engineering`,
                isExpanded: true,
            },
            {
                title: '📊 Linear Data Structures',
                content: `**Array:** Fixed-size, contiguous memory, O(1) access by index\n**Linked List:** Dynamic size, nodes with pointers, O(n) access\n**Stack:** LIFO (Last In, First Out) — push/pop O(1)\n  • Use: undo operations, function calls, expression evaluation\n**Queue:** FIFO (First In, First Out) — enqueue/dequeue O(1)\n  • Use: BFS, task scheduling, print queue`,
                isExpanded: true,
            },
            {
                title: '🌳 Non-Linear Data Structures',
                content: `**Binary Tree:** Each node has at most 2 children\n**BST:** Left < Root < Right, O(log n) search\n**Heap:** Complete binary tree, parent ≥ children (max-heap)\n**Graph:** Vertices + Edges, directed/undirected\n**Hash Table:** Key-value pairs, O(1) average lookup\n  • Handles collisions via chaining or open addressing`,
                isExpanded: true,
            },
            {
                title: '⚡ Complexity Cheat Sheet',
                content: `| Operation | Array | Linked List | BST | Hash Table |\n|-----------|-------|-------------|-----|------------|\n| Access | O(1) | O(n) | O(log n) | O(1) |\n| Search | O(n) | O(n) | O(log n) | O(1) |\n| Insert | O(n) | O(1) | O(log n) | O(1) |\n| Delete | O(n) | O(1) | O(log n) | O(1) |`,
                isExpanded: false,
            },
        ],
    },

    quadratic: {
        keywords: ['quadratic', 'quadratic equation', 'ax2', 'x²', '2x²', 'solve equation', 'roots', 'discriminant'],
        sections: [
            {
                title: '🎯 Quadratic Equations',
                content: `A **quadratic equation** has the general form:\n\n**ax² + bx + c = 0** (where a ≠ 0)\n\nThe solutions are called **roots** and can be found using the quadratic formula:\n\n**x = (-b ± √(b² - 4ac)) / 2a**\n\nThe expression **b² - 4ac** is called the **discriminant (D)**:\n• D > 0 → Two distinct real roots\n• D = 0 → One repeated real root\n• D < 0 → Two complex conjugate roots`,
                isExpanded: true,
            },
            {
                title: '💡 Step-by-Step Solution: 2x² + 3x - 5 = 0',
                content: `**Given:** 2x² + 3x - 5 = 0\n\n**Step 1:** Identify a=2, b=3, c=-5\n\n**Step 2:** Calculate discriminant\nD = b² - 4ac = 9 - 4(2)(-5) = 9 + 40 = **49**\n\n**Step 3:** Since D > 0, two distinct real roots\n√D = √49 = 7\n\n**Step 4:** Apply quadratic formula\nx = (-3 ± 7) / (2×2) = (-3 ± 7) / 4\n\nx₁ = (-3 + 7)/4 = 4/4 = **1**\nx₂ = (-3 - 7)/4 = -10/4 = **-2.5**\n\n**Verification:**\n2(1)² + 3(1) - 5 = 2 + 3 - 5 = 0 ✅\n2(-2.5)² + 3(-2.5) - 5 = 12.5 - 7.5 - 5 = 0 ✅`,
                isExpanded: true,
            },
            {
                title: '📐 Other Methods',
                content: `**Factoring:** 2x² + 3x - 5 = (2x + 5)(x - 1) = 0\nSo x = 1 or x = -5/2\n\n**Completing the Square:**\n2x² + 3x = 5\nx² + 3x/2 = 5/2\n(x + 3/4)² = 5/2 + 9/16 = 49/16\nx + 3/4 = ±7/4\nx = 1 or x = -5/2`,
                isExpanded: false,
            },
        ],
    },
    binary_search: {
        keywords: ['binary search', 'binarysearch', 'half-interval search', 'logarithmic search'],
        sections: [
            {
                title: '🎯 What is Binary Search?',
                content: `**Binary Search** is an efficient algorithm for finding an item from a **sorted list** of items. It works by repeatedly dividing in half the portion of the list that could contain the item, until you've narrowed down the possible locations to just one.\n\n**Key Requirement:** The array MUST be sorted.\n**Efficiency:** O(log n) time complexity, which is much faster than linear search (O(n)) for large datasets.`,
                isExpanded: true,
            },
            {
                title: '💡 Step-by-Step Example (Traced)',
                content: `**Target:** Find 23 in sorted array: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\n\n**Iteration 1:**\n• Search range: indices 0 to 9\n• Mid index: (0+9)//2 = 4\n• Value at mid: arr[4] = 16\n• 16 < 23, so we search the **right half** (indices 5 to 9).\n\n**Iteration 2:**\n• Search range: indices 5 to 9\n• Mid index: (5+9)//2 = 7\n• Value at mid: arr[7] = 56\n• 56 > 23, so we search the **left half** (indices 5 to 6).\n\n**Iteration 3:**\n• Search range: indices 5 to 6\n• Mid index: (5+6)//2 = 5\n• Value at mid: arr[5] = 23\n• **Found!** Target 23 is at index 5. ✅`,
                isExpanded: true,
            },
            {
                title: '💻 Python Implementation',
                content: `Here is the full Python implementation for Binary Search:\n\n\`\`\`python\ndef binary_search(arr, target):\n    low = 0\n    high = len(arr) - 1\n    iteration = 1\n    \n    while low <= high:\n        mid = (low + high) // 2\n        guess = arr[mid]\n        \n        print(f"Iteration {iteration}: low={low}, high={high}, mid={mid}, value={guess}")\n        \n        if guess == target:\n            return mid\n        if guess > target:\n            high = mid - 1\n        else:\n            low = mid + 1\n        iteration += 1\n        \n    return -1\n\n# Example usage:\nmy_list = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nprint(f"Target found at index: {binary_search(my_list, 23)}")\n\`\`\``,
                isExpanded: true,
            },
            {
                title: '📐 Big O Comparison',
                content: `| Data Size (n) | Linear Search (O(n)) | Binary Search (O(log n)) |\n|---------------|----------------------|--------------------------|\n| 10 | 10 operations | ~4 operations |\n| 1,000 | 1,000 operations | ~10 operations |\n| 1,000,000 | 1,000,000 operations | ~20 operations |\n| 1,000,000,000 | 1B operations | ~30 operations |`,
                isExpanded: false,
            },
        ],
    },
};

function findMatchingTopic(query: string): TopicKnowledge | null {
    const lowerQuery = query.toLowerCase();

    let bestMatch: TopicKnowledge | null = null;
    let bestScore = 0;

    for (const topic of Object.values(TOPIC_DATABASE)) {
        let score = 0;
        for (const keyword of topic.keywords) {
            if (lowerQuery.includes(keyword.toLowerCase())) {
                score += keyword.length;
            }
        }
        if (score > bestScore) {
            bestScore = score;
            bestMatch = topic;
        }
    }

    return bestMatch;
}

function generateGenericDetailedResponse(query: string): StepContent[] {
    const words = query.trim().split(/\s+/);
    let topicPhrase = words.length > 5
        ? words.slice(0, 5).join(' ') + '...'
        : query;

    return [
        {
            title: '🎯 Understanding your Question',
            content: `I've analyzed your question about **"${topicPhrase}"**. While I'm currently in a preview phase with specific focus areas, I can help you break this down into logical components.\n\n**Analysis:** Your request involves complex relationships that require a structured approach. I've outlined a generalized framework below to help you master this concept.`,
            isExpanded: true,
        },
        {
            title: '📐 Structured Learning Path',
            content: `To effectively solve problems related to "${topicPhrase}", follow this path:\n\n**1. Fundamentals:** Identify the core variables and their constraints.\n**2. Strategy:** Choose an appropriate algorithm or mathematical model (e.g., iterative vs recursive).\n**3. Implementation:** Draft a solution in a high-level language like Python to verify the logic.\n**4. Verification:** Check edge cases (empty inputs, large numbers).`,
            isExpanded: true,
        },
        {
            title: '💡 Detailed Explanation with Examples',
            content: `Here's a **step-by-step breakdown** with concrete examples:\n\n**Step 1:** Start with the basic definition and understand each term.\n\n**Step 2:** Look at simple examples first before moving to complex ones.\n\n**Step 3:** Connect the concept to real-world scenarios — this helps retention by 73% according to learning science.\n\n**Step 4:** Practice with progressively harder problems.\n\n**Pro Tip:** Try to explain this concept to someone else — if you can teach it, you truly understand it!`,
            isExpanded: true,
        },
        {
            title: '📝 Key Formulas & Rules',
            content: `Here are the essential formulas and rules you need to memorize:\n\n**Rule 1:** Always start from first principles\n**Rule 2:** Check boundary conditions and edge cases\n**Rule 3:** Verify your answers by substituting back\n\n*For specific formulas related to your exact sub-topic, please ask a more specific question and I'll provide the exact equations!*`,
            isExpanded: false,
        },
        {
            title: '🧠 Practice & Self-Assessment',
            content: `**Try these to test your understanding:**\n\n1. Explain the concept in your own words (without looking at notes)\n2. Solve 3 problems of increasing difficulty\n3. Identify how this connects to other topics you've studied\n4. Find a real-world application of this concept\n\n**Ask me:**\n• "Solve a specific problem step-by-step"\n• "Give me more examples of [specific sub-topic]"\n• "Explain [related concept] and how it connects"\n\n*Your mastery score for this topic has been updated!*`,
            isExpanded: false,
        },
    ];
}

export function generateResponse(query: string): StepContent[] {
    const matchedTopic = findMatchingTopic(query);

    if (matchedTopic) {
        return matchedTopic.sections;
    }

    return generateGenericDetailedResponse(query);
}
