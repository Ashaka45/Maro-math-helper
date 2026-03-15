export const courses = [
  // ─────────────────────────────────────────────
  // MIDDLE SCHOOL
  // ─────────────────────────────────────────────
  {
    id: 'ms1',
    title: 'Arithmetic Foundations',
    level: 'Middle School',
    description: 'Build a rock-solid number sense with operations, factors, and exponents.',
    icon: '🔢',
    color: '#0D9488',
    topics: [
      {
        id: 'ms1t1',
        title: 'Order of Operations',
        lessons: [
          {
            id: 'ms1t1l1',
            title: 'PEMDAS / BODMAS',
            duration: '6 min',
            content: {
              intro: 'When a math expression has multiple operations, the order you perform them matters. PEMDAS (Parentheses, Exponents, Multiplication/Division, Addition/Subtraction) gives the universal rules.',
              formulas: [
                { label: 'Order', formula: 'P → E → M/D → A/S', note: 'Left-to-right for same-level operations (M&D, then A&S).' },
              ],
              example: {
                problem: 'Evaluate: 3 + 6 × (2² − 1)',
                steps: [
                  { step: 1, action: 'Parentheses first — solve inside', math: '2² − 1 = 4 − 1 = 3', explanation: 'Inside the parentheses, exponent before subtraction gives 3.' },
                  { step: 2, action: 'Multiply', math: '6 × 3 = 18', explanation: 'Multiplication before addition.' },
                  { step: 3, action: 'Add', math: '3 + 18 = 21', explanation: 'Final addition gives the result.' },
                ],
                answer: '21',
              },
              concepts: ['Always resolve parentheses first.', 'Exponents come before multiply/divide.', 'Multiplication and division are equal priority — go left to right.', 'Addition and subtraction are equal priority — go left to right.'],
              tip: 'A common mistake is doing addition before multiplication — remember M/D always beats A/S.',
            },
          },
          {
            id: 'ms1t1l2',
            title: 'Nested Parentheses & Brackets',
            duration: '5 min',
            content: {
              intro: 'Expressions can have parentheses inside brackets inside braces. Always work from the innermost grouping outward.',
              formulas: [
                { label: 'Nesting order', formula: '{ [ ( ) ] }  →  innermost first', note: 'Resolve the deepest level, then work outward.' },
              ],
              example: {
                problem: 'Simplify: 2 × {3 + [4 × (5 − 2)]}',
                steps: [
                  { step: 1, action: 'Innermost parentheses', math: '5 − 2 = 3', explanation: 'Resolve the round brackets first.' },
                  { step: 2, action: 'Square brackets', math: '4 × 3 = 12  →  3 + 12 = 15', explanation: 'Multiply, then add inside the square brackets.' },
                  { step: 3, action: 'Curly braces', math: '2 × 15 = 30', explanation: 'Multiply the remaining factor.' },
                ],
                answer: '30',
              },
              concepts: ['Work from inside out through grouping symbols.', 'Brackets and braces are just visual helpers — same rules apply.', 'Simplify each layer completely before moving outward.'],
              tip: 'Colour-code nested brackets on paper to avoid losing track of which closing bracket belongs where.',
            },
          },
        ],
      },
      {
        id: 'ms1t2',
        title: 'Factors & Multiples',
        lessons: [
          {
            id: 'ms1t2l1',
            title: 'GCF and LCM',
            duration: '7 min',
            content: {
              intro: 'The Greatest Common Factor (GCF) is the largest number that divides two integers. The Least Common Multiple (LCM) is the smallest number both integers divide into.',
              formulas: [
                { label: 'GCF via prime factorization', formula: 'GCF(a,b) = product of shared prime factors', note: 'Take each common prime at its lowest power.' },
                { label: 'LCM relationship', formula: 'LCM(a,b) = (a × b) / GCF(a,b)', note: 'Quick formula once GCF is known.' },
              ],
              example: {
                problem: 'Find GCF(36, 48) and LCM(36, 48)',
                steps: [
                  { step: 1, action: 'Prime-factorise both', math: '36 = 2² × 3²\n48 = 2⁴ × 3', explanation: 'Break each number down to prime factors.' },
                  { step: 2, action: 'GCF — shared primes at lowest power', math: 'GCF = 2² × 3 = 12', explanation: '2 appears in both (min power = 2), 3 appears in both (min power = 1).' },
                  { step: 3, action: 'LCM — using formula', math: 'LCM = (36 × 48) / 12 = 1728 / 12 = 144', explanation: 'Or take each prime at its highest power: 2⁴ × 3² = 16 × 9 = 144.' },
                ],
                answer: 'GCF = 12, LCM = 144',
              },
              concepts: ['GCF is used to simplify fractions.', 'LCM is used to add fractions with different denominators.', 'GCF × LCM = a × b for any two integers a, b.'],
              tip: 'List prime factors in a table side-by-side — it makes spotting common and unique factors much faster.',
            },
          },
          {
            id: 'ms1t2l2',
            title: 'Prime Factorisation',
            duration: '5 min',
            content: {
              intro: 'Every integer greater than 1 can be expressed as a unique product of prime numbers. This is the Fundamental Theorem of Arithmetic.',
              formulas: [
                { label: 'Factor tree', formula: 'n = p₁^a × p₂^b × p₃^c × …', note: 'Primes p₁ < p₂ < p₃ … with respective exponents.' },
              ],
              example: {
                problem: 'Write 360 as a product of primes.',
                steps: [
                  { step: 1, action: 'Divide by 2 repeatedly', math: '360 ÷ 2 = 180 ÷ 2 = 90 ÷ 2 = 45', explanation: '2 goes into 360 three times.' },
                  { step: 2, action: 'Divide by 3', math: '45 ÷ 3 = 15 ÷ 3 = 5', explanation: '3 goes into 45 twice, leaving prime 5.' },
                  { step: 3, action: 'Write full factorisation', math: '360 = 2³ × 3² × 5', explanation: 'Three 2s, two 3s, one 5.' },
                ],
                answer: '360 = 2³ × 3² × 5',
              },
              concepts: ['A prime has exactly two factors: 1 and itself.', 'Every composite number has a unique prime factorisation.', 'Useful for GCF, LCM, simplifying radicals, and more.'],
              tip: 'Always start dividing by the smallest prime (2), then 3, 5, 7… to build your factor tree systematically.',
            },
          },
        ],
      },
      {
        id: 'ms1t3',
        title: 'Integers & Absolute Value',
        lessons: [
          {
            id: 'ms1t3l1',
            title: 'Adding & Subtracting Integers',
            duration: '5 min',
            content: {
              intro: 'Integers include all positive and negative whole numbers and zero. Adding or subtracting them follows sign rules that can be visualised on a number line.',
              formulas: [
                { label: 'Same signs', formula: 'a + b  →  add magnitudes, keep sign', note: '(−5) + (−3) = −8' },
                { label: 'Different signs', formula: 'a + (−b)  →  subtract magnitudes, take sign of larger', note: '7 + (−4) = 3' },
                { label: 'Subtraction rule', formula: 'a − b = a + (−b)', note: 'Rewrite subtraction as adding the opposite.' },
              ],
              example: {
                problem: 'Evaluate: −8 + 3 − (−5)',
                steps: [
                  { step: 1, action: 'Rewrite subtraction', math: '−8 + 3 + 5', explanation: 'Subtracting −5 becomes adding +5.' },
                  { step: 2, action: 'Add positives', math: '3 + 5 = 8', explanation: 'Combine the positive terms.' },
                  { step: 3, action: 'Combine with negative', math: '−8 + 8 = 0', explanation: 'Equal magnitudes, opposite signs cancel.' },
                ],
                answer: '0',
              },
              concepts: ['Subtracting a negative is the same as adding a positive.', 'On a number line, adding moves right and subtracting moves left.', 'The sign of the answer matches the integer with the greater absolute value.'],
              tip: 'When you see −(−n), immediately replace it with +n before doing anything else.',
            },
          },
          {
            id: 'ms1t3l2',
            title: 'Absolute Value',
            duration: '4 min',
            content: {
              intro: 'The absolute value of a number is its distance from zero on the number line — always non-negative.',
              formulas: [
                { label: 'Definition', formula: '|a| = a if a ≥ 0,  |a| = −a if a < 0', note: '|−7| = 7,  |4| = 4,  |0| = 0' },
              ],
              example: {
                problem: 'Solve: |2x − 6| = 10',
                steps: [
                  { step: 1, action: 'Split into two cases', math: '2x − 6 = 10   OR   2x − 6 = −10', explanation: 'Absolute value equals a positive number means two possible inner values.' },
                  { step: 2, action: 'Solve case 1', math: '2x = 16  →  x = 8', explanation: 'Add 6, then divide by 2.' },
                  { step: 3, action: 'Solve case 2', math: '2x = −4  →  x = −2', explanation: 'Add 6, then divide by 2.' },
                ],
                answer: 'x = 8  or  x = −2',
              },
              concepts: ['Absolute value represents distance, so it is always ≥ 0.', 'Absolute value equations typically have two solutions.', '|a| = |−a| for any real number a.'],
              tip: 'Always check both solutions back in the original equation to make sure neither is extraneous.',
            },
          },
        ],
      },
      {
        id: 'ms1t4',
        title: 'Exponents & Square Roots',
        lessons: [
          {
            id: 'ms1t4l1',
            title: 'Laws of Exponents',
            duration: '7 min',
            content: {
              intro: 'Exponent laws let you multiply, divide, and raise powers to powers without expanding everything out. Mastering these rules is essential for algebra.',
              formulas: [
                { label: 'Product rule', formula: 'aᵐ × aⁿ = aᵐ⁺ⁿ', note: 'Same base — add exponents.' },
                { label: 'Quotient rule', formula: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ', note: 'Same base — subtract exponents.' },
                { label: 'Power rule', formula: '(aᵐ)ⁿ = aᵐⁿ', note: 'Power of a power — multiply exponents.' },
                { label: 'Zero exponent', formula: 'a⁰ = 1  (a ≠ 0)', note: 'Any non-zero base to the 0 is 1.' },
                { label: 'Negative exponent', formula: 'a⁻ⁿ = 1 / aⁿ', note: 'Flip to positive exponent in denominator.' },
              ],
              example: {
                problem: 'Simplify: (2x³)² × x⁻¹',
                steps: [
                  { step: 1, action: 'Apply power rule to (2x³)²', math: '2² × x^(3×2) = 4x⁶', explanation: 'Square both the coefficient and the variable.' },
                  { step: 2, action: 'Multiply with x⁻¹', math: '4x⁶ × x⁻¹ = 4x^(6+(−1)) = 4x⁵', explanation: 'Product rule: add exponents.' },
                ],
                answer: '4x⁵',
              },
              concepts: ['Product rule: add exponents (same base).', 'Power rule: multiply exponents.', 'Negative exponents mean reciprocal.', 'a⁰ = 1 for any non-zero a.'],
              tip: 'Always check that bases match before applying product or quotient rules.',
            },
          },
          {
            id: 'ms1t4l2',
            title: 'Square Roots & Cube Roots',
            duration: '6 min',
            content: {
              intro: 'A square root undoes squaring: √(a²) = a. A cube root undoes cubing: ∛(a³) = a. Simplifying radicals means pulling out perfect square factors.',
              formulas: [
                { label: 'Square root', formula: '√(ab) = √a × √b', note: 'Split under the radical to simplify.' },
                { label: 'Cube root', formula: '∛(a³) = a', note: 'Any perfect cube simplifies fully.' },
              ],
              example: {
                problem: 'Simplify: √72',
                steps: [
                  { step: 1, action: 'Factor out largest perfect square', math: '72 = 36 × 2', explanation: '36 is a perfect square (6²).' },
                  { step: 2, action: 'Split the radical', math: '√72 = √36 × √2', explanation: 'Using the product property of radicals.' },
                  { step: 3, action: 'Simplify', math: '√36 = 6  →  6√2', explanation: 'Result is 6√2.' },
                ],
                answer: '6√2',
              },
              concepts: ['Find the largest perfect square factor to simplify efficiently.', '√(a/b) = √a / √b — radicals distribute over division too.', 'Cube roots follow the same logic with perfect cubes (1, 8, 27, 64…).'],
              tip: 'Memorise perfect squares up to 15² = 225 — it makes simplifying radicals much faster.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'ms2',
    title: 'Fractions, Decimals & Percentages',
    level: 'Middle School',
    description: 'Fluency with fractions, decimals, and percentages — the backbone of everyday math.',
    icon: '½',
    color: '#059669',
    topics: [
      {
        id: 'ms2t1',
        title: 'Fractions',
        lessons: [
          {
            id: 'ms2t1l1',
            title: 'Adding & Subtracting Fractions',
            duration: '6 min',
            content: {
              intro: 'To add or subtract fractions, they must share a common denominator. Find the LCM of the denominators, convert, then operate on the numerators.',
              formulas: [
                { label: 'Same denominator', formula: 'a/c ± b/c = (a ± b)/c', note: 'Operate on numerators, keep denominator.' },
                { label: 'Different denominators', formula: 'a/b + c/d = (ad + bc) / bd', note: 'Cross-multiply numerators, multiply denominators.' },
              ],
              example: {
                problem: '2/3 + 5/4',
                steps: [
                  { step: 1, action: 'Find LCM of 3 and 4', math: 'LCM(3,4) = 12', explanation: 'The smallest number both 3 and 4 divide into.' },
                  { step: 2, action: 'Convert both fractions', math: '2/3 = 8/12,   5/4 = 15/12', explanation: 'Multiply numerator and denominator by the missing factor.' },
                  { step: 3, action: 'Add numerators', math: '8/12 + 15/12 = 23/12', explanation: 'Denominators match — add the tops.' },
                ],
                answer: '23/12  (or 1 11/12)',
              },
              concepts: ['The denominator tells you the size of each piece; they must match to combine.', 'Always simplify the final fraction if possible.', 'Mixed numbers can be converted to improper fractions first.'],
              tip: 'Use LCM for the common denominator (not just the product) to keep numbers smaller.',
            },
          },
          {
            id: 'ms2t1l2',
            title: 'Multiplying & Dividing Fractions',
            duration: '5 min',
            content: {
              intro: 'Multiplying fractions is straightforward — multiply tops, multiply bottoms. Dividing by a fraction means multiplying by its reciprocal.',
              formulas: [
                { label: 'Multiply', formula: '(a/b) × (c/d) = ac / bd', note: 'Multiply numerators together and denominators together.' },
                { label: 'Divide', formula: '(a/b) ÷ (c/d) = (a/b) × (d/c)', note: '"Keep, Change, Flip" — keep first, change ÷ to ×, flip second.' },
              ],
              example: {
                problem: '(3/4) ÷ (9/8)',
                steps: [
                  { step: 1, action: 'Flip the second fraction', math: '9/8  →  8/9', explanation: 'Division becomes multiplication by the reciprocal.' },
                  { step: 2, action: 'Multiply', math: '(3/4) × (8/9) = 24/36', explanation: 'Top × top, bottom × bottom.' },
                  { step: 3, action: 'Simplify', math: '24/36 = 2/3', explanation: 'GCF(24, 36) = 12; divide both by 12.' },
                ],
                answer: '2/3',
              },
              concepts: ['Division by a fraction is the same as multiplying by its reciprocal.', 'Cross-cancel before multiplying to keep numbers small.', 'A whole number n = n/1 for fraction operations.'],
              tip: 'Cross-cancel diagonally before multiplying — it avoids large numbers and extra simplification at the end.',
            },
          },
        ],
      },
      {
        id: 'ms2t2',
        title: 'Percentage Problems',
        lessons: [
          {
            id: 'ms2t2l1',
            title: 'Percent of a Number & Reverse Percent',
            duration: '6 min',
            content: {
              intro: 'Percentages express a ratio out of 100. Finding a percent of a number, finding what percent one number is of another, and working backwards from a percentage are three essential skills.',
              formulas: [
                { label: 'Percent of a number', formula: 'Part = (Percent / 100) × Whole', note: 'e.g. 30% of 80 = 0.30 × 80 = 24' },
                { label: 'Find the percent', formula: 'Percent = (Part / Whole) × 100', note: 'e.g. 18 is what % of 72? → (18/72)×100 = 25%' },
                { label: 'Find the whole', formula: 'Whole = Part / (Percent / 100)', note: 'e.g. 40 is 25% of what? → 40/0.25 = 160' },
              ],
              example: {
                problem: 'A jacket costs $120 after a 20% discount. What was the original price?',
                steps: [
                  { step: 1, action: 'Identify what we know', math: '$120 = 80% of original', explanation: 'After 20% off, 80% of the original price remains.' },
                  { step: 2, action: 'Use the "find the whole" formula', math: 'Original = 120 / 0.80', explanation: 'Divide the part by its decimal percentage.' },
                  { step: 3, action: 'Calculate', math: '120 / 0.80 = $150', explanation: 'The original price was $150.' },
                ],
                answer: '$150',
              },
              concepts: ['Percent means "per hundred" — always convert to a decimal (÷100) before calculating.', 'Percentage increase/decrease applies to the original value.', '"Of" in math usually means multiply.'],
              tip: 'For reverse percent problems, identify what percentage the given value represents before dividing.',
            },
          },
          {
            id: 'ms2t2l2',
            title: 'Percentage Change',
            duration: '5 min',
            content: {
              intro: 'Percentage change measures how much a quantity increases or decreases relative to its original value. It is widely used in finance, science, and statistics.',
              formulas: [
                { label: 'Percentage change', formula: '% Change = [(New − Old) / Old] × 100', note: 'Positive = increase, negative = decrease.' },
              ],
              example: {
                problem: 'A stock price rises from $45 to $63. What is the percentage increase?',
                steps: [
                  { step: 1, action: 'Find the change', math: '63 − 45 = 18', explanation: 'New minus old.' },
                  { step: 2, action: 'Divide by original', math: '18 / 45 = 0.4', explanation: 'Express the change as a fraction of the original.' },
                  { step: 3, action: 'Convert to percent', math: '0.4 × 100 = 40%', explanation: 'Multiply by 100.' },
                ],
                answer: '40% increase',
              },
              concepts: ['Always divide by the ORIGINAL (old) value, not the new one.', 'A result over 100% means the quantity more than doubled.', 'Successive percentage changes are NOT simply additive.'],
              tip: 'A 10% rise followed by a 10% fall does NOT return to the original — it ends slightly lower.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'ms3',
    title: 'Pre-Algebra',
    level: 'Middle School',
    description: 'Variables, equations, and proportional reasoning — your gateway to algebra.',
    icon: '𝑥',
    color: '#0891B2',
    topics: [
      {
        id: 'ms3t1',
        title: 'Solving Equations',
        lessons: [
          {
            id: 'ms3t1l1',
            title: 'One & Two-Step Equations',
            duration: '6 min',
            content: {
              intro: 'An equation is a statement that two expressions are equal. To solve for a variable, use inverse operations to isolate it — whatever you do to one side, do to the other.',
              formulas: [
                { label: 'Balance rule', formula: 'If a = b, then a ± c = b ± c  and  a×c = b×c', note: 'Keep the equation balanced — same operation on both sides.' },
              ],
              example: {
                problem: 'Solve: 3x − 7 = 14',
                steps: [
                  { step: 1, action: 'Add 7 to both sides', math: '3x − 7 + 7 = 14 + 7  →  3x = 21', explanation: 'Undo the subtraction to isolate the term with x.' },
                  { step: 2, action: 'Divide both sides by 3', math: 'x = 21 / 3 = 7', explanation: 'Undo the multiplication to isolate x.' },
                  { step: 3, action: 'Check', math: '3(7) − 7 = 21 − 7 = 14  ✓', explanation: 'Substitute back to verify.' },
                ],
                answer: 'x = 7',
              },
              concepts: ['Undo operations in reverse PEMDAS order.', 'Addition undoes subtraction; multiplication undoes division.', 'Always verify your answer by substituting back.'],
              tip: 'Think of the equation as a balance scale — anything you do to one side must be done to the other.',
            },
          },
          {
            id: 'ms3t1l2',
            title: 'Equations with Variables on Both Sides',
            duration: '7 min',
            content: {
              intro: 'When a variable appears on both sides of the equation, collect all variable terms on one side and all constants on the other, then solve.',
              formulas: [],
              example: {
                problem: 'Solve: 5x + 3 = 2x + 18',
                steps: [
                  { step: 1, action: 'Subtract 2x from both sides', math: '5x − 2x + 3 = 18  →  3x + 3 = 18', explanation: 'Move variable terms to the left.' },
                  { step: 2, action: 'Subtract 3 from both sides', math: '3x = 15', explanation: 'Move constants to the right.' },
                  { step: 3, action: 'Divide by 3', math: 'x = 5', explanation: 'Isolate x.' },
                  { step: 4, action: 'Check', math: '5(5)+3 = 28,   2(5)+18 = 28  ✓', explanation: 'Both sides equal 28.' },
                ],
                answer: 'x = 5',
              },
              concepts: ['Collect like terms — variables on one side, numbers on the other.', 'If you get 0 = 0, the equation has infinitely many solutions.', 'If you get a false statement (e.g. 3 = 7), there is no solution.'],
              tip: 'Move the smaller variable term across the equals sign to avoid working with negative coefficients.',
            },
          },
        ],
      },
      {
        id: 'ms3t2',
        title: 'Ratios & Proportions',
        lessons: [
          {
            id: 'ms3t2l1',
            title: 'Ratios and Unit Rates',
            duration: '5 min',
            content: {
              intro: 'A ratio compares two quantities. A unit rate expresses a ratio with a denominator of 1, making comparisons easy.',
              formulas: [
                { label: 'Unit rate', formula: 'Unit rate = quantity A / quantity B', note: 'e.g. 300 miles in 5 hours → 60 miles per hour' },
              ],
              example: {
                problem: 'A car travels 240 miles on 8 gallons. What is the fuel efficiency in miles per gallon?',
                steps: [
                  { step: 1, action: 'Set up the ratio', math: '240 miles / 8 gallons', explanation: 'Divide distance by fuel used.' },
                  { step: 2, action: 'Simplify to unit rate', math: '240 ÷ 8 = 30 miles per gallon', explanation: 'Denominator becomes 1.' },
                ],
                answer: '30 miles per gallon',
              },
              concepts: ['Ratios can be written as a:b, a/b, or "a to b".', 'Unit rates simplify comparison between options.', 'Equivalent ratios form a proportion.'],
              tip: 'Always include units in your answer — "30 miles/gallon" is more useful than just "30".',
            },
          },
          {
            id: 'ms3t2l2',
            title: 'Solving Proportions',
            duration: '6 min',
            content: {
              intro: 'A proportion states that two ratios are equal. Cross-multiplication is the most efficient method to solve for an unknown.',
              formulas: [
                { label: 'Cross-multiplication', formula: 'a/b = c/d  →  ad = bc', note: 'Multiply diagonally across the equals sign.' },
              ],
              example: {
                problem: 'Solve: x/15 = 8/12',
                steps: [
                  { step: 1, action: 'Cross-multiply', math: '12x = 15 × 8 = 120', explanation: 'Multiply the extremes and the means.' },
                  { step: 2, action: 'Divide both sides by 12', math: 'x = 120 / 12 = 10', explanation: 'Isolate x.' },
                ],
                answer: 'x = 10',
              },
              concepts: ['Cross-multiplication works because multiplying both sides by bd clears both denominators.', 'Proportions model many real-world situations: maps, recipes, scale drawings.', 'Always verify: check that both fractions reduce to the same value.'],
              tip: 'Reduce either fraction before cross-multiplying to work with smaller numbers.',
            },
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // HIGH SCHOOL
  // ─────────────────────────────────────────────
  {
    id: 'hs1',
    title: 'Algebra I',
    level: 'High School',
    description: 'Linear equations, inequalities, graphing, and polynomials — the core of algebra.',
    icon: '📐',
    color: '#4F46E5',
    topics: [
      {
        id: 'hs1t1',
        title: 'Linear Equations & Inequalities',
        lessons: [
          {
            id: 'hs1t1l1',
            title: 'Solving Multi-Step Equations',
            duration: '8 min',
            content: {
              intro: 'Multi-step equations require combining like terms, distributing, and using inverse operations in sequence to isolate the variable.',
              formulas: [
                { label: 'Distributive property', formula: 'a(b + c) = ab + ac', note: 'Used to remove parentheses before solving.' },
              ],
              example: {
                problem: 'Solve: 2(3x − 4) + 5 = 3x + 9',
                steps: [
                  { step: 1, action: 'Distribute', math: '6x − 8 + 5 = 3x + 9', explanation: 'Multiply 2 through the parentheses.' },
                  { step: 2, action: 'Combine like terms on left', math: '6x − 3 = 3x + 9', explanation: '−8 + 5 = −3.' },
                  { step: 3, action: 'Subtract 3x from both sides', math: '3x − 3 = 9', explanation: 'Collect variable terms on left.' },
                  { step: 4, action: 'Add 3, then divide', math: '3x = 12  →  x = 4', explanation: 'Isolate x.' },
                ],
                answer: 'x = 4',
              },
              concepts: ['Distribute first, then combine like terms, then isolate.', 'Like terms have the same variable and exponent.', 'Double-check by substituting the answer back in.'],
              tip: 'Write every step — skipping steps in multi-step problems is the #1 source of errors.',
            },
          },
          {
            id: 'hs1t1l2',
            title: 'Linear Inequalities',
            duration: '7 min',
            content: {
              intro: 'Inequalities are solved like equations but with one crucial rule: multiplying or dividing by a negative number reverses the inequality sign.',
              formulas: [
                { label: 'Flip rule', formula: 'If a > b and c < 0, then ac < bc', note: 'Sign flips when multiplying/dividing by a negative.' },
              ],
              example: {
                problem: 'Solve and graph: −3x + 6 > 15',
                steps: [
                  { step: 1, action: 'Subtract 6', math: '−3x > 9', explanation: 'Isolate the variable term.' },
                  { step: 2, action: 'Divide by −3 (flip sign!)', math: 'x < −3', explanation: 'Dividing by a negative reverses the inequality.' },
                  { step: 3, action: 'Graph', math: 'Open circle at −3, shade left', explanation: 'Open circle because x ≠ −3 (strict inequality).' },
                ],
                answer: 'x < −3',
              },
              concepts: ['The inequality sign flips only when multiplying or dividing by a negative.', 'Open circle = strict inequality (<, >). Closed circle = or-equal-to (≤, ≥).', 'Solution sets are often written in interval notation: (−∞, −3).'],
              tip: 'Always flip the inequality sign when dividing or multiplying by a negative — forgetting this is the most common mistake.',
            },
          },
        ],
      },
      {
        id: 'hs1t2',
        title: 'Graphing Lines',
        lessons: [
          {
            id: 'hs1t2l1',
            title: 'Slope and y-intercept',
            duration: '7 min',
            content: {
              intro: 'The slope-intercept form of a line makes it easy to graph any linear equation. The slope measures steepness and direction; the y-intercept is where the line crosses the y-axis.',
              formulas: [
                { label: 'Slope-intercept form', formula: 'y = mx + b', note: 'm = slope, b = y-intercept.' },
                { label: 'Slope formula', formula: 'm = (y₂ − y₁) / (x₂ − x₁)', note: '"Rise over run" between two points.' },
              ],
              example: {
                problem: 'Graph the line through (1, 2) and (3, 8). Write its equation.',
                steps: [
                  { step: 1, action: 'Calculate slope', math: 'm = (8 − 2) / (3 − 1) = 6/2 = 3', explanation: 'Rise of 6, run of 2.' },
                  { step: 2, action: 'Use point-slope to find b', math: '2 = 3(1) + b  →  b = −1', explanation: 'Substitute one point into y = mx + b.' },
                  { step: 3, action: 'Write equation', math: 'y = 3x − 1', explanation: 'Slope 3, y-intercept −1.' },
                ],
                answer: 'y = 3x − 1',
              },
              concepts: ['Positive slope → line rises left to right. Negative → falls.', 'Slope of 0 → horizontal line. Undefined slope → vertical line.', 'Parallel lines have equal slopes; perpendicular lines have slopes that are negative reciprocals.'],
              tip: 'To graph quickly: plot the y-intercept first, then use rise/run to find a second point.',
            },
          },
          {
            id: 'hs1t2l2',
            title: 'Systems of Linear Equations',
            duration: '9 min',
            content: {
              intro: 'A system of two linear equations can be solved by substitution, elimination, or graphing. The solution is the point where the two lines intersect.',
              formulas: [],
              example: {
                problem: 'Solve: 2x + y = 8  and  x − y = 1',
                steps: [
                  { step: 1, action: 'Add the two equations (elimination)', math: '(2x + y) + (x − y) = 8 + 1  →  3x = 9', explanation: 'The y terms cancel out.' },
                  { step: 2, action: 'Solve for x', math: 'x = 3', explanation: 'Divide both sides by 3.' },
                  { step: 3, action: 'Substitute into first equation', math: '2(3) + y = 8  →  y = 2', explanation: 'Back-substitute to find y.' },
                ],
                answer: '(3, 2)',
              },
              concepts: ['One solution: lines intersect at one point.', 'No solution: lines are parallel (same slope, different intercepts).', 'Infinite solutions: lines are identical.'],
              tip: 'Choose elimination when coefficients are easy to cancel; substitution when one variable is already isolated.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'hs2',
    title: 'Algebra II',
    level: 'High School',
    description: 'Quadratics, functions, exponentials, and logarithms — algebra at its most powerful.',
    icon: '𝑓',
    color: '#6366F1',
    topics: [
      {
        id: 'hs2t1',
        title: 'Quadratic Equations',
        lessons: [
          {
            id: 'hs2t1l1',
            title: 'The Quadratic Formula',
            duration: '9 min',
            content: {
              intro: 'Any quadratic equation ax² + bx + c = 0 can be solved with the quadratic formula. The discriminant b² − 4ac reveals how many real solutions exist.',
              formulas: [
                { label: 'Quadratic formula', formula: 'x = (−b ± √(b² − 4ac)) / 2a', note: 'For ax² + bx + c = 0, a ≠ 0.' },
                { label: 'Discriminant', formula: 'Δ = b² − 4ac', note: 'Δ > 0: two real roots.  Δ = 0: one root.  Δ < 0: no real roots.' },
              ],
              example: {
                problem: 'Solve: 2x² − 5x − 3 = 0',
                steps: [
                  { step: 1, action: 'Identify a, b, c', math: 'a = 2,  b = −5,  c = −3', explanation: 'Read off the coefficients.' },
                  { step: 2, action: 'Calculate discriminant', math: 'Δ = (−5)² − 4(2)(−3) = 25 + 24 = 49', explanation: '49 > 0 so two distinct real roots.' },
                  { step: 3, action: 'Apply formula', math: 'x = (5 ± √49) / 4 = (5 ± 7) / 4', explanation: '√49 = 7.' },
                  { step: 4, action: 'Both solutions', math: 'x = 12/4 = 3   or   x = −2/4 = −1/2', explanation: 'Take + and − separately.' },
                ],
                answer: 'x = 3  or  x = −1/2',
              },
              concepts: ['The ± in the formula gives two solutions.', 'A negative discriminant means complex (imaginary) roots.', 'Factor first when possible — it is faster than the formula.'],
              tip: 'Always simplify the discriminant before taking its square root — it often simplifies to a perfect square.',
            },
          },
          {
            id: 'hs2t1l2',
            title: 'Completing the Square',
            duration: '8 min',
            content: {
              intro: 'Completing the square converts a quadratic to vertex form, revealing the vertex of the parabola and providing another route to solving quadratics.',
              formulas: [
                { label: 'Vertex form', formula: 'y = a(x − h)² + k', note: 'Vertex at (h, k).' },
                { label: 'Completing the square', formula: 'x² + bx = (x + b/2)² − (b/2)²', note: 'Add and subtract (b/2)² to complete the square.' },
              ],
              example: {
                problem: 'Convert to vertex form: y = x² − 6x + 5',
                steps: [
                  { step: 1, action: 'Group and prepare', math: 'y = (x² − 6x) + 5', explanation: 'Leave constant outside the bracket.' },
                  { step: 2, action: 'Add (b/2)² inside, subtract outside', math: 'y = (x² − 6x + 9) + 5 − 9', explanation: '(−6/2)² = 9; compensate by −9.' },
                  { step: 3, action: 'Factor the perfect square trinomial', math: 'y = (x − 3)² − 4', explanation: 'x² − 6x + 9 = (x − 3)².' },
                ],
                answer: 'y = (x − 3)² − 4;  Vertex: (3, −4)',
              },
              concepts: ['The vertex is the minimum (a > 0) or maximum (a < 0) of the parabola.', 'Completing the square is also the derivation of the quadratic formula.', 'Vertex form instantly shows shifts and reflections.'],
              tip: 'If a ≠ 1, factor out a from the x² and x terms before completing the square.',
            },
          },
        ],
      },
      {
        id: 'hs2t2',
        title: 'Logarithms',
        lessons: [
          {
            id: 'hs2t2l1',
            title: 'Logarithm Laws',
            duration: '8 min',
            content: {
              intro: 'A logarithm is the inverse of an exponential: log_b(x) = y means b^y = x. Three core laws govern how logarithms combine.',
              formulas: [
                { label: 'Definition', formula: 'log_b(x) = y  ↔  b^y = x', note: 'b > 0, b ≠ 1, x > 0.' },
                { label: 'Product rule', formula: 'log_b(MN) = log_b(M) + log_b(N)', note: 'Log of a product = sum of logs.' },
                { label: 'Quotient rule', formula: 'log_b(M/N) = log_b(M) − log_b(N)', note: 'Log of a quotient = difference of logs.' },
                { label: 'Power rule', formula: 'log_b(M^p) = p · log_b(M)', note: 'Exponent becomes a multiplier.' },
                { label: 'Change of base', formula: 'log_b(x) = ln(x) / ln(b)', note: 'Compute any log using natural log or log₁₀.' },
              ],
              example: {
                problem: 'Expand: log₂(8x⁵)',
                steps: [
                  { step: 1, action: 'Product rule', math: 'log₂(8) + log₂(x⁵)', explanation: 'Separate the product.' },
                  { step: 2, action: 'Evaluate log₂(8)', math: 'log₂(8) = 3   (because 2³ = 8)', explanation: '8 is a power of 2.' },
                  { step: 3, action: 'Power rule on x⁵', math: '5 · log₂(x)', explanation: 'Bring the exponent down.' },
                  { step: 4, action: 'Combine', math: '3 + 5log₂(x)', explanation: 'Final expanded form.' },
                ],
                answer: '3 + 5 log₂(x)',
              },
              concepts: ['Logs and exponentials undo each other: b^(log_b x) = x.', 'ln is log base e (natural log); log₁₀ is the common log.', 'Logarithms convert multiplication to addition — essential for solving exponential equations.'],
              tip: 'You can only apply log laws when the base is the same across all terms.',
            },
          },
          {
            id: 'hs2t2l2',
            title: 'Solving Exponential & Log Equations',
            duration: '8 min',
            content: {
              intro: 'To solve exponential equations, take a logarithm of both sides. To solve logarithmic equations, exponentiate both sides. Always check for extraneous solutions.',
              formulas: [
                { label: 'Solve for x in exponent', formula: 'a^x = b  →  x = log(b) / log(a)', note: 'Apply change-of-base after taking log.' },
              ],
              example: {
                problem: 'Solve: 3^(2x) = 81',
                steps: [
                  { step: 1, action: 'Rewrite 81 as a power of 3', math: '81 = 3⁴', explanation: '3 × 3 × 3 × 3 = 81.' },
                  { step: 2, action: 'Set exponents equal', math: '2x = 4', explanation: 'Same base on both sides → equate exponents.' },
                  { step: 3, action: 'Solve', math: 'x = 2', explanation: 'Divide both sides by 2.' },
                ],
                answer: 'x = 2',
              },
              concepts: ['If a^f(x) = a^g(x) and a ≠ 1, then f(x) = g(x).', 'When bases cannot be matched, take log of both sides.', 'Always verify: log is undefined for non-positive arguments.'],
              tip: 'Look for common base opportunities first — they make the problem much simpler than using the change-of-base formula.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'hs3',
    title: 'Trigonometry',
    level: 'High School',
    description: 'Angles, triangles, the unit circle, and trig identities — the language of waves and cycles.',
    icon: '∿',
    color: '#A855F7',
    topics: [
      {
        id: 'hs3t1',
        title: 'Right Triangle Trigonometry',
        lessons: [
          {
            id: 'hs3t1l1',
            title: 'SOH-CAH-TOA',
            duration: '7 min',
            content: {
              intro: 'In a right triangle, the six trig functions relate an angle to ratios of the triangle\'s sides. SOH-CAH-TOA is the key mnemonic for the three primary ratios.',
              formulas: [
                { label: 'Sine', formula: 'sin(θ) = Opposite / Hypotenuse', note: 'SOH' },
                { label: 'Cosine', formula: 'cos(θ) = Adjacent / Hypotenuse', note: 'CAH' },
                { label: 'Tangent', formula: 'tan(θ) = Opposite / Adjacent', note: 'TOA  (also tan = sin/cos)' },
              ],
              example: {
                problem: 'In a right triangle, angle θ = 35°, hypotenuse = 10. Find the opposite side.',
                steps: [
                  { step: 1, action: 'Choose the correct ratio', math: 'sin(θ) = Opposite / Hypotenuse', explanation: 'We know hypotenuse and want opposite → use sine.' },
                  { step: 2, action: 'Substitute and solve', math: 'sin(35°) = x / 10  →  x = 10 × sin(35°)', explanation: 'Multiply both sides by 10.' },
                  { step: 3, action: 'Calculate', math: 'x ≈ 10 × 0.5736 ≈ 5.74', explanation: 'Use calculator or trig table.' },
                ],
                answer: '≈ 5.74',
              },
              concepts: ['The hypotenuse is always opposite the 90° angle and is the longest side.', 'Opposite and adjacent are relative to the angle in question.', 'The three reciprocal functions: csc = 1/sin, sec = 1/cos, cot = 1/tan.'],
              tip: 'Draw and label the triangle before writing any equation — identifying O, A, H correctly prevents the most common errors.',
            },
          },
          {
            id: 'hs3t1l2',
            title: 'Law of Sines & Cosines',
            duration: '9 min',
            content: {
              intro: 'For non-right triangles, the Law of Sines handles angle-side pairs, while the Law of Cosines handles the case when you know all three sides or two sides and the included angle.',
              formulas: [
                { label: 'Law of Sines', formula: 'a/sin(A) = b/sin(B) = c/sin(C)', note: 'Use when you have an angle-side pair.' },
                { label: 'Law of Cosines', formula: 'c² = a² + b² − 2ab·cos(C)', note: 'Use for SAS or SSS configurations.' },
              ],
              example: {
                problem: 'Triangle: a = 7, b = 10, C = 60°. Find side c.',
                steps: [
                  { step: 1, action: 'Apply Law of Cosines', math: 'c² = 7² + 10² − 2(7)(10)cos(60°)', explanation: 'We have SAS — two sides and the included angle.' },
                  { step: 2, action: 'Substitute cos(60°) = 0.5', math: 'c² = 49 + 100 − 140(0.5) = 149 − 70 = 79', explanation: 'Evaluate each term.' },
                  { step: 3, action: 'Take square root', math: 'c = √79 ≈ 8.89', explanation: 'Final side length.' },
                ],
                answer: 'c ≈ 8.89',
              },
              concepts: ['Law of Cosines reduces to Pythagorean theorem when C = 90° (cos 90° = 0).', 'Law of Sines is ambiguous (ASS case) — there may be 0, 1, or 2 triangles.', 'Area of triangle: (1/2)ab sin(C).'],
              tip: 'When deciding between Sines and Cosines, check whether you have a complete angle-side pair (Sines) or SAS/SSS (Cosines).',
            },
          },
        ],
      },
      {
        id: 'hs3t2',
        title: 'Trigonometric Identities',
        lessons: [
          {
            id: 'hs3t2l1',
            title: 'Pythagorean & Reciprocal Identities',
            duration: '8 min',
            content: {
              intro: 'Trigonometric identities are equations true for all valid angles. They are used to simplify expressions and prove other results.',
              formulas: [
                { label: 'Pythagorean identity', formula: 'sin²(θ) + cos²(θ) = 1', note: 'Foundation of all trig simplification.' },
                { label: 'Derived 1', formula: '1 + tan²(θ) = sec²(θ)', note: 'Divide Pythagorean identity by cos²θ.' },
                { label: 'Derived 2', formula: '1 + cot²(θ) = csc²(θ)', note: 'Divide Pythagorean identity by sin²θ.' },
              ],
              example: {
                problem: 'Simplify: (sin²θ + cos²θ) / cos²θ',
                steps: [
                  { step: 1, action: 'Apply Pythagorean identity to numerator', math: '1 / cos²θ', explanation: 'sin²θ + cos²θ = 1.' },
                  { step: 2, action: 'Recognize reciprocal identity', math: '= sec²θ', explanation: '1/cos²θ = sec²(θ) by definition.' },
                ],
                answer: 'sec²θ',
              },
              concepts: ['The Pythagorean identity comes directly from the unit circle definition.', 'Work on one side at a time when proving identities.', 'Rewriting everything in terms of sin and cos is a reliable fallback strategy.'],
              tip: 'When proving an identity, always start with the more complex side — it gives more room to manipulate.',
            },
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // COLLEGE
  // ─────────────────────────────────────────────
  {
    id: 'col1',
    title: 'Calculus I',
    level: 'College',
    description: 'Limits, derivatives, and their applications — the mathematics of change.',
    icon: 'd/dx',
    color: '#F59E0B',
    topics: [
      {
        id: 'col1t1',
        title: 'Limits',
        lessons: [
          {
            id: 'col1t1l1',
            title: 'Introduction to Limits',
            duration: '9 min',
            content: {
              intro: 'A limit describes the value a function approaches as the input approaches some value. Limits underpin all of calculus — derivatives and integrals are both defined as limits.',
              formulas: [
                { label: 'Limit notation', formula: 'lim[x→a] f(x) = L', note: 'f(x) approaches L as x approaches a.' },
                { label: 'Limit laws', formula: 'lim(f ± g) = lim f ± lim g\nlim(fg) = lim f · lim g', note: 'Limits distribute over arithmetic operations.' },
              ],
              example: {
                problem: 'Evaluate: lim[x→3] (x² − 9) / (x − 3)',
                steps: [
                  { step: 1, action: 'Try direct substitution', math: '(9−9)/(3−3) = 0/0', explanation: 'Indeterminate — need to simplify.' },
                  { step: 2, action: 'Factor numerator', math: '(x−3)(x+3) / (x−3)', explanation: 'x² − 9 is a difference of squares.' },
                  { step: 3, action: 'Cancel common factor', math: 'x + 3  (for x ≠ 3)', explanation: 'The (x−3) terms cancel.' },
                  { step: 4, action: 'Substitute', math: 'lim[x→3] (x+3) = 6', explanation: 'Now direct substitution works.' },
                ],
                answer: '6',
              },
              concepts: ['A limit can exist even if f(a) is undefined.', 'Left-hand and right-hand limits must agree for the two-sided limit to exist.', 'Direct substitution works whenever f is continuous at a.'],
              tip: 'For 0/0 or ∞/∞ indeterminate forms, try factoring, rationalizing, or L\'Hôpital\'s rule.',
            },
          },
          {
            id: 'col1t1l2',
            title: 'Continuity',
            duration: '7 min',
            content: {
              intro: 'A function is continuous at a point if the limit exists there, the function is defined there, and they are equal. Continuity means you can draw the graph without lifting your pencil.',
              formulas: [
                { label: 'Continuity at a', formula: 'lim[x→a] f(x) = f(a)', note: 'Three conditions: limit exists, f(a) defined, they are equal.' },
              ],
              example: {
                problem: 'Is f(x) = (x²−4)/(x−2) continuous at x=2? How can it be made continuous?',
                steps: [
                  { step: 1, action: 'Check if f(2) is defined', math: 'f(2) = 0/0 — undefined', explanation: 'Division by zero at x = 2.' },
                  { step: 2, action: 'Find the limit', math: 'lim[x→2] (x+2)(x−2)/(x−2) = lim(x+2) = 4', explanation: 'Factor and cancel.' },
                  { step: 3, action: 'Removable discontinuity', math: 'Define f(2) = 4 to fill the hole', explanation: 'Assigning f(2) = 4 makes f continuous at x = 2.' },
                ],
                answer: 'Not continuous as stated; redefine f(2) = 4 to make it continuous.',
              },
              concepts: ['Removable discontinuity: hole that can be filled.', 'Jump discontinuity: left and right limits exist but differ.', 'Infinite discontinuity: function grows without bound near the point.'],
              tip: 'The Intermediate Value Theorem guarantees a root between two points where f has opposite signs — but only for continuous functions.',
            },
          },
        ],
      },
      {
        id: 'col1t2',
        title: 'Differentiation',
        lessons: [
          {
            id: 'col1t2l1',
            title: 'Differentiation Rules',
            duration: '10 min',
            content: {
              intro: 'The derivative f′(x) measures the instantaneous rate of change of f. Core rules allow you to differentiate any combination of polynomial, exponential, and trigonometric functions without using the limit definition each time.',
              formulas: [
                { label: 'Power rule', formula: 'd/dx [xⁿ] = n·xⁿ⁻¹', note: 'Most-used rule in calculus.' },
                { label: 'Product rule', formula: 'd/dx [uv] = u′v + uv′', note: '"First times derivative of second plus second times derivative of first."' },
                { label: 'Quotient rule', formula: 'd/dx [u/v] = (u′v − uv′) / v²', note: '"Low d-High minus High d-Low, over Low squared."' },
                { label: 'Chain rule', formula: 'd/dx [f(g(x))] = f′(g(x)) · g′(x)', note: 'Differentiate the outside, keep the inside, multiply by the inside\'s derivative.' },
              ],
              example: {
                problem: 'Find dy/dx for y = (3x² + 1)⁵',
                steps: [
                  { step: 1, action: 'Identify outer and inner functions', math: 'f(u) = u⁵,  u = 3x² + 1', explanation: 'This is a composition — use chain rule.' },
                  { step: 2, action: 'Differentiate outer (keep inner)', math: '5u⁴ = 5(3x² + 1)⁴', explanation: 'Power rule on the outer function.' },
                  { step: 3, action: 'Multiply by derivative of inner', math: 'd/dx[3x² + 1] = 6x', explanation: 'Power rule on the inner function.' },
                  { step: 4, action: 'Combine', math: 'dy/dx = 5(3x²+1)⁴ · 6x = 30x(3x²+1)⁴', explanation: 'Multiply the two parts together.' },
                ],
                answer: '30x(3x² + 1)⁴',
              },
              concepts: ['Power rule: bring the exponent down, reduce it by one.', 'Chain rule is needed whenever you have a function of a function.', 'The derivative of eˣ is eˣ; the derivative of sin(x) is cos(x).'],
              tip: 'For the chain rule, always ask "is there an inner function?" — if yes, you must multiply by its derivative.',
            },
          },
          {
            id: 'col1t2l2',
            title: 'Applications of Derivatives',
            duration: '10 min',
            content: {
              intro: 'Derivatives have powerful applications: finding where functions increase or decrease, locating maxima and minima, and understanding concavity.',
              formulas: [
                { label: 'Critical points', formula: 'Set f′(x) = 0 or undefined', note: 'Candidates for local max/min.' },
                { label: 'First Derivative Test', formula: 'f′ changes + to −: local max\nf′ changes − to +: local min', note: 'Test signs on either side of critical points.' },
                { label: 'Concavity', formula: 'f″ > 0: concave up (cup)  |  f″ < 0: concave down (cap)', note: 'Inflection points where f″ changes sign.' },
              ],
              example: {
                problem: 'Find local extrema of f(x) = x³ − 3x² − 9x + 5',
                steps: [
                  { step: 1, action: 'Find f′(x)', math: 'f′(x) = 3x² − 6x − 9', explanation: 'Power rule on each term.' },
                  { step: 2, action: 'Set f′ = 0 and solve', math: '3(x² − 2x − 3) = 3(x−3)(x+1) = 0  →  x = 3, −1', explanation: 'Factor the derivative.' },
                  { step: 3, action: 'First derivative test', math: 'x=−1: f′ changes + to − → local max\nx=3: f′ changes − to + → local min', explanation: 'Test sign of f′ on intervals.' },
                  { step: 4, action: 'Calculate function values', math: 'f(−1) = 10 (max),  f(3) = −22 (min)', explanation: 'Substitute x into f(x).' },
                ],
                answer: 'Local max at (−1, 10); Local min at (3, −22)',
              },
              concepts: ['A critical point is not necessarily an extremum — it could be an inflection point.', 'The Second Derivative Test: f″(c) > 0 at critical point → local min; f″(c) < 0 → local max.', 'Global extrema on a closed interval occur at critical points or endpoints.'],
              tip: 'Always evaluate f at the endpoints when finding absolute extrema on a closed interval.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'col2',
    title: 'Calculus II',
    level: 'College',
    description: 'Integration techniques, applications of integrals, and infinite series.',
    icon: '∫',
    color: '#EF4444',
    topics: [
      {
        id: 'col2t1',
        title: 'Integration',
        lessons: [
          {
            id: 'col2t1l1',
            title: 'The Fundamental Theorem of Calculus',
            duration: '10 min',
            content: {
              intro: 'The Fundamental Theorem of Calculus (FTC) is the bridge between differentiation and integration. It tells us that differentiation and integration are inverse processes.',
              formulas: [
                { label: 'FTC Part 1', formula: 'd/dx [∫(a to x) f(t) dt] = f(x)', note: 'Differentiation undoes integration.' },
                { label: 'FTC Part 2', formula: '∫(a to b) f(x) dx = F(b) − F(a)', note: 'F is any antiderivative of f.' },
                { label: 'Power rule for integration', formula: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)', note: 'Reverse of the differentiation power rule.' },
              ],
              example: {
                problem: 'Evaluate: ∫(1 to 3) (2x + 4) dx',
                steps: [
                  { step: 1, action: 'Find antiderivative', math: 'F(x) = x² + 4x', explanation: '∫2x dx = x², ∫4 dx = 4x.' },
                  { step: 2, action: 'Apply FTC Part 2', math: 'F(3) − F(1) = (9+12) ��� (1+4)', explanation: 'Evaluate at upper then lower bound.' },
                  { step: 3, action: 'Subtract', math: '21 − 5 = 16', explanation: 'The definite integral equals 16.' },
                ],
                answer: '16',
              },
              concepts: ['The indefinite integral ∫f dx = F + C includes the constant of integration C.', 'The definite integral represents the net signed area under the curve.', 'FTC Part 2 means we only need one antiderivative to evaluate any definite integral.'],
              tip: 'The + C is essential for indefinite integrals — losing it will cost marks and can produce wrong specific-function solutions.',
            },
          },
          {
            id: 'col2t1l2',
            title: 'Integration by Substitution',
            duration: '9 min',
            content: {
              intro: 'U-substitution is the integration counterpart of the chain rule. Identify an inner function u, compute du, then rewrite the integral entirely in terms of u.',
              formulas: [
                { label: 'Substitution', formula: '∫ f(g(x)) g′(x) dx = ∫ f(u) du', note: 'Let u = g(x), du = g′(x) dx.' },
              ],
              example: {
                problem: 'Evaluate: ∫ 2x(x² + 1)⁴ dx',
                steps: [
                  { step: 1, action: 'Choose u', math: 'u = x² + 1', explanation: 'The inner function of the composition.' },
                  { step: 2, action: 'Compute du', math: 'du = 2x dx', explanation: 'Differentiate u with respect to x.' },
                  { step: 3, action: 'Substitute', math: '∫ u⁴ du', explanation: '2x dx is replaced by du, (x²+1)⁴ by u⁴.' },
                  { step: 4, action: 'Integrate and back-substitute', math: 'u⁵/5 + C = (x²+1)⁵/5 + C', explanation: 'Power rule, then replace u with x²+1.' },
                ],
                answer: '(x² + 1)⁵ / 5 + C',
              },
              concepts: ['The key is spotting that g′(x) is present in the integrand.', 'For definite integrals with substitution, change the bounds in terms of u.', 'After substituting, the entire integrand and dx must be in terms of u.'],
              tip: 'If du is almost but not exactly present, check if it is off by a constant multiplier — you can adjust constants freely.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'col3',
    title: 'Linear Algebra',
    level: 'College',
    description: 'Vectors, matrices, determinants, and eigenvalues — the mathematics of data and space.',
    icon: '⊞',
    color: '#F97316',
    topics: [
      {
        id: 'col3t1',
        title: 'Matrices',
        lessons: [
          {
            id: 'col3t1l1',
            title: 'Matrix Multiplication',
            duration: '10 min',
            content: {
              intro: 'Matrix multiplication is not element-by-element — the (i,j) entry of the product AB is the dot product of row i of A and column j of B. Matrix multiplication is only defined when the inner dimensions match.',
              formulas: [
                { label: 'Dimensions', formula: '(m×n) · (n×p) = (m×p)', note: 'Inner dimensions must match; outer dimensions give result size.' },
                { label: 'Entry formula', formula: '(AB)ᵢⱼ = Σₖ AᵢₖBₖⱼ', note: 'Sum over k for each row-column dot product.' },
              ],
              example: {
                problem: 'Multiply: A = [[1,2],[3,4]], B = [[5,6],[7,8]]',
                steps: [
                  { step: 1, action: 'Top-left entry (row 1 · col 1)', math: '1×5 + 2×7 = 5+14 = 19', explanation: 'Dot product of first row of A with first column of B.' },
                  { step: 2, action: 'Top-right (row 1 · col 2)', math: '1×6 + 2×8 = 6+16 = 22', explanation: 'Dot product of first row of A with second column of B.' },
                  { step: 3, action: 'Bottom-left (row 2 · col 1)', math: '3×5 + 4×7 = 15+28 = 43', explanation: 'Second row, first column.' },
                  { step: 4, action: 'Bottom-right (row 2 · col 2)', math: '3×6 + 4×8 = 18+32 = 50', explanation: 'Second row, second column.' },
                ],
                answer: 'AB = [[19, 22], [43, 50]]',
              },
              concepts: ['AB ≠ BA in general — matrix multiplication is not commutative.', 'The identity matrix I satisfies AI = IA = A.', 'A matrix times its inverse gives I: A·A⁻¹ = I.'],
              tip: 'Always verify dimensions before multiplying — if inner dimensions don\'t match, the product is undefined.',
            },
          },
          {
            id: 'col3t1l2',
            title: 'Determinants',
            duration: '9 min',
            content: {
              intro: 'The determinant of a square matrix is a scalar that encodes geometric and algebraic information: it tells you the scale factor of the transformation and whether the matrix is invertible.',
              formulas: [
                { label: '2×2 determinant', formula: 'det[[a,b],[c,d]] = ad − bc', note: 'Product of main diagonal minus product of anti-diagonal.' },
                { label: 'Invertibility', formula: 'A is invertible ↔ det(A) ≠ 0', note: 'Zero determinant means the matrix is singular.' },
              ],
              example: {
                problem: 'Find det(A) for A = [[3,8],[4,6]]',
                steps: [
                  { step: 1, action: 'Apply 2×2 formula', math: 'det = (3)(6) − (8)(4)', explanation: 'Main diagonal product minus anti-diagonal product.' },
                  { step: 2, action: 'Calculate', math: '18 − 32 = −14', explanation: 'The determinant is negative — matrix flips orientation.' },
                ],
                answer: 'det(A) = −14',
              },
              concepts: ['|det(A)| = scale factor of the transformation (area or volume scaling).', 'det(AB) = det(A)·det(B).', 'det(Aᵀ) = det(A) — determinant is unchanged by transpose.'],
              tip: 'A negative determinant means the transformation includes a reflection — the sign carries geometric meaning.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'col4',
    title: 'Discrete Mathematics',
    level: 'College',
    description: 'Logic, sets, combinatorics, and graph theory — the math behind computing and cryptography.',
    icon: '∑',
    color: '#06B6D4',
    topics: [
      {
        id: 'col4t1',
        title: 'Combinatorics',
        lessons: [
          {
            id: 'col4t1l1',
            title: 'Permutations & Combinations',
            duration: '8 min',
            content: {
              intro: 'Counting arrangements (permutations) and selections (combinations) are fundamental to probability. The key question: does order matter?',
              formulas: [
                { label: 'Permutations (order matters)', formula: 'P(n,r) = n! / (n−r)!', note: 'Arrangements of r items from n distinct items.' },
                { label: 'Combinations (order does not matter)', formula: 'C(n,r) = n! / [r!(n−r)!]', note: 'Selections of r items from n — also written nCr or C(n,r).' },
              ],
              example: {
                problem: 'A committee of 3 is chosen from 8 people. How many ways?',
                steps: [
                  { step: 1, action: 'Order does not matter → use combinations', math: 'C(8,3) = 8! / (3! × 5!)', explanation: 'Choosing 3 from 8, order irrelevant.' },
                  { step: 2, action: 'Simplify', math: '(8 × 7 × 6) / (3 × 2 × 1) = 336/6 = 56', explanation: 'Cancel the 5! in numerator and denominator.' },
                ],
                answer: '56 ways',
              },
              concepts: ['Permutation: arranged in a row — order changes the outcome.', 'Combination: chosen as a group — order does not matter.', 'C(n,r) = C(n, n−r) — choosing r is the same as leaving out n−r.'],
              tip: 'Ask yourself: "Would swapping two items give a different outcome?" If yes, use permutations. If no, use combinations.',
            },
          },
          {
            id: 'col4t1l2',
            title: 'The Binomial Theorem',
            duration: '7 min',
            content: {
              intro: 'The Binomial Theorem gives a formula for expanding (a + b)ⁿ without multiplying n times. The coefficients are Pascal\'s triangle values — or equivalently, combinations C(n,k).',
              formulas: [
                { label: 'Binomial theorem', formula: '(a+b)ⁿ = Σ(k=0 to n) C(n,k) aⁿ⁻ᵏ bᵏ', note: 'kth term (from 0): C(n,k) aⁿ⁻ᵏ bᵏ.' },
              ],
              example: {
                problem: 'Expand (x + 2)³',
                steps: [
                  { step: 1, action: 'List coefficients using C(3,k)', math: 'C(3,0)=1, C(3,1)=3, C(3,2)=3, C(3,3)=1', explanation: 'Row 3 of Pascal\'s triangle.' },
                  { step: 2, action: 'Write each term', math: '1·x³ + 3·x²·2 + 3·x·4 + 1·8', explanation: 'a = x, b = 2; powers decrease/increase.' },
                  { step: 3, action: 'Simplify', math: 'x³ + 6x² + 12x + 8', explanation: 'Multiply coefficients with powers of 2.' },
                ],
                answer: 'x³ + 6x² + 12x + 8',
              },
              concepts: ['The exponents of a and b always sum to n in each term.', 'The first and last coefficients are always 1.', 'C(n,k) = C(n, n−k) explains the symmetry of Pascal\'s triangle.'],
              tip: 'For large n, write out the C(n,k) values first using the combination formula rather than drawing a huge Pascal\'s triangle.',
            },
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // ADVANCED
  // ─────────────────────────────────────────────
  {
    id: 'adv1',
    title: 'Multivariable Calculus',
    level: 'Advanced',
    description: 'Extend calculus to functions of multiple variables — gradients, multiple integrals, and vector fields.',
    icon: '∇',
    color: '#0EA5E9',
    topics: [
      {
        id: 'adv1t1',
        title: 'Partial Derivatives',
        lessons: [
          {
            id: 'adv1t1l1',
            title: 'Partial Derivatives & the Gradient',
            duration: '10 min',
            content: {
              intro: 'A partial derivative measures the rate of change of a multivariable function with respect to one variable while treating all others as constants. The gradient vector collects all partial derivatives and points in the direction of steepest ascent.',
              formulas: [
                { label: 'Partial derivative', formula: '∂f/∂x: treat y (and other vars) as constants, differentiate in x', note: 'Notation: fₓ or ∂f/∂x.' },
                { label: 'Gradient', formula: '∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)', note: 'Points in the direction of maximum increase of f.' },
              ],
              example: {
                problem: 'Find ∇f for f(x,y) = x³y + sin(xy)',
                steps: [
                  { step: 1, action: 'Compute ∂f/∂x', math: '∂f/∂x = 3x²y + y·cos(xy)', explanation: 'Treat y as constant; chain rule on sin(xy).' },
                  { step: 2, action: 'Compute ∂f/∂y', math: '∂f/∂y = x³ + x·cos(xy)', explanation: 'Treat x as constant; chain rule on sin(xy).' },
                  { step: 3, action: 'Write gradient', math: '∇f = (3x²y + y cos(xy),  x³ + x cos(xy))', explanation: 'Collect into a vector.' },
                ],
                answer: '∇f = (3x²y + y cos(xy),  x³ + x cos(xy))',
              },
              concepts: ['Partial derivatives generalise single-variable derivatives to higher dimensions.', 'The gradient is perpendicular to level curves of f.', 'The directional derivative in direction u is ∇f · û.'],
              tip: 'When taking ∂/∂x, literally cross out all y terms that don\'t involve x — they differentiate to zero.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'adv2',
    title: 'Real Analysis',
    level: 'Advanced',
    description: 'Rigorous foundations of calculus — limits, continuity, and integration from first principles.',
    icon: 'ℝ',
    color: '#6D28D9',
    topics: [
      {
        id: 'adv2t1',
        title: 'Sequences & Convergence',
        lessons: [
          {
            id: 'adv2t1l1',
            title: 'Epsilon-Delta Definition of a Limit',
            duration: '12 min',
            content: {
              intro: 'The formal definition of a limit makes precise the intuitive idea of "approaching." It eliminates vagueness by using the ε-δ (epsilon-delta) framework introduced by Weierstrass.',
              formulas: [
                { label: 'Formal limit definition', formula: 'lim[x→a] f(x) = L  iff\n∀ε>0, ∃δ>0 : 0<|x−a|<δ ⟹ |f(x)−L|<ε', note: 'For every desired precision ε, a neighbourhood δ exists that keeps f within ε of L.' },
              ],
              example: {
                problem: 'Prove: lim[x→2] (3x − 1) = 5 using ε-δ definition.',
                steps: [
                  { step: 1, action: 'Set up |f(x) − L| < ε', math: '|3x − 1 − 5| = |3x − 6| = 3|x − 2| < ε', explanation: 'Simplify the expression |f(x) − L|.' },
                  { step: 2, action: 'Solve for |x − a|', math: '|x − 2| < ε/3', explanation: 'Divide through by 3.' },
                  { step: 3, action: 'Choose δ', math: 'Let δ = ε/3', explanation: 'This δ makes the implication hold.' },
                  { step: 4, action: 'Verify', math: 'If |x−2| < δ = ε/3, then 3|x−2| < ε  ✓', explanation: 'The choice of δ works for every ε.' },
                ],
                answer: 'Proved: lim[x→2] (3x−1) = 5',
              },
              concepts: ['ε represents the allowed output error; δ represents the input restriction.', 'The definition is universal: it must work for every ε > 0.', 'Scratch work (find δ in terms of ε) goes separately from the formal proof.'],
              tip: 'The proof structure is always: "Given ε > 0, choose δ = …, then show that 0 < |x−a| < δ implies |f(x)−L| < ε."',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'adv3',
    title: 'Number Theory',
    level: 'Advanced',
    description: 'Properties of integers, primes, congruences, and their applications in cryptography.',
    icon: 'ℕ',
    color: '#0F766E',
    topics: [
      {
        id: 'adv3t1',
        title: 'Modular Arithmetic',
        lessons: [
          {
            id: 'adv3t1l1',
            title: 'Congruences',
            duration: '9 min',
            content: {
              intro: 'Modular arithmetic is arithmetic on remainders. Two integers are congruent modulo n if they have the same remainder when divided by n. This forms the basis of modern cryptography.',
              formulas: [
                { label: 'Congruence definition', formula: 'a ≡ b (mod n)  iff  n | (a − b)', note: '"a is congruent to b mod n" — n divides a−b.' },
                { label: 'Operations', formula: 'If a≡b and c≡d (mod n):\na+c ≡ b+d,  a−c ≡ b−d,  ac ≡ bd  (mod n)', note: 'Congruences are preserved under addition, subtraction, and multiplication.' },
              ],
              example: {
                problem: 'Find 7¹⁰⁰ mod 5',
                steps: [
                  { step: 1, action: 'Reduce base mod 5', math: '7 ≡ 2 (mod 5)', explanation: '7 = 1×5 + 2, remainder is 2.' },
                  { step: 2, action: 'Find the pattern of powers of 2 mod 5', math: '2¹≡2, 2²≡4, 2³≡3, 2⁴≡1 (mod 5)', explanation: 'Powers of 2 cycle with period 4 mod 5.' },
                  { step: 3, action: 'Reduce exponent mod 4', math: '100 = 25×4 + 0  →  100 ≡ 0 (mod 4)', explanation: 'The cycle has length 4.' },
                  { step: 4, action: 'Conclude', math: '2¹⁰⁰ ≡ 2⁴ ≡ (2⁴)²⁵ ≡ 1²⁵ = 1 (mod 5)', explanation: 'Since 100 is divisible by 4, we get 1.' },
                ],
                answer: '7¹⁰⁰ ≡ 1 (mod 5)',
              },
              concepts: ['Congruences partition integers into equivalence classes (residue classes).', 'Fermat\'s Little Theorem: if p is prime and gcd(a,p)=1, then aᵖ⁻¹ ≡ 1 (mod p).', 'Used in RSA encryption, checksums, and calendar calculations.'],
              tip: 'When computing large powers mod n, find the cycle length first — it often reduces a huge exponent to a small one.',
            },
          },
          {
            id: 'adv3t1l2',
            title: 'The Euclidean Algorithm',
            duration: '8 min',
            content: {
              intro: 'The Euclidean Algorithm efficiently computes the GCF of two integers using repeated division. Its extended version finds integers x, y such that ax + by = GCF(a,b).',
              formulas: [
                { label: 'Algorithm', formula: 'GCF(a,b) = GCF(b, a mod b)\nBase case: GCF(a,0) = a', note: 'Repeat until remainder is 0.' },
                { label: "Bezout's identity", formula: 'GCF(a,b) = ax + by  for some integers x, y', note: 'Found via the Extended Euclidean Algorithm.' },
              ],
              example: {
                problem: 'Find GCF(252, 105) using the Euclidean Algorithm.',
                steps: [
                  { step: 1, action: 'Divide 252 by 105', math: '252 = 2×105 + 42', explanation: 'Quotient 2, remainder 42.' },
                  { step: 2, action: 'Divide 105 by 42', math: '105 = 2×42 + 21', explanation: 'Quotient 2, remainder 21.' },
                  { step: 3, action: 'Divide 42 by 21', math: '42 = 2×21 + 0', explanation: 'Remainder 0 — done.' },
                  { step: 4, action: 'GCF is last non-zero remainder', math: 'GCF(252, 105) = 21', explanation: 'The last non-zero remainder is 21.' },
                ],
                answer: 'GCF(252, 105) = 21',
              },
              concepts: ['The algorithm terminates because remainders strictly decrease at each step.', 'Time complexity is O(log(min(a,b))) — very efficient for large numbers.', 'The Extended Algorithm is essential for finding modular inverses in cryptography.'],
              tip: 'Write each step as a division equation — it makes running the Extended Algorithm (back-substitution) straightforward.',
            },
          },
        ],
      },
    ],
  },
];
