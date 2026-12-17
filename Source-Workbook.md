# Source · A GitHub reading workbook

Four papers, four repositories, twelve short exercises. Start with [the interactive feed](https://zhangoyini.github.io/Source-Lab/) in your browser or follow the links below directly on GitHub. Each link pins the exact revision used for that lesson.

## Your first 15 minutes

1. Run a demo, change one input, and predict the result before you run it again.
2. Follow a line link. On GitHub, read the highlighted code, then scroll up to the nearest function definition. Identify its inputs and what it returns or yields.
3. Write down one intermediate value and the line that changes it. Answer each question before opening its explanation.
4. Finish with the transfer exercise. A good answer includes a prediction, a specific code reference, and a reason.

The feed runs small JavaScript demonstrations. The linked Python and C++ repositories are the source material. No account or package installation is needed for this reading path.

## 1. Turing machines

[caleb531/automata](https://github.com/caleb531/automata) · [automata/tm/dtm.py @ 04dc194](https://github.com/caleb531/automata/blob/04dc1947315f322825991b5dc637604567703c9c/automata/tm/dtm.py#L48-L77) · [Turing · On Computable Numbers, §§1–3](https://theory.stanford.edu/~trevisan/cs172-07/turing36.pdf)

The dot is a blank. The robot reads one cell at a time. Each x marks a used 0 and each y marks a used 1. This Python example recognizes one or more zeros followed by exactly as many ones. Turing’s paper introduces the machine model. This example comes from the repository.

**Try it** — Trace 0011 on paper. Use columns for step number, state, tape and head position. Begin at q0 with the head over the first 0. Compare the trace with 001.

### 1.1 Read a transition

[Inspect lines 54–62](https://github.com/caleb531/automata/blob/04dc1947315f322825991b5dc637604567703c9c/automata/tm/dtm.py#L54-L62)

Find q0 in the transitions dictionary. Its inner keys are the symbols under the head. Each tuple gives the next state, the replacement symbol and the direction.

**Reset to 0011. What happens on the first step?**

- [ ] A. Write x, move right into q1
- [ ] B. Write y, move left into q2
- [ ] C. Move right without writing

<details>
<summary>Check your reasoning</summary>

**A.** Line 56 applies because q0 reads 0. The new tape is x011 and the head points at the second 0. Line 61 belongs to q1.

</details>

### 1.2 Follow the update

[Inspect lines 203–220](https://github.com/caleb531/automata/blob/04dc1947315f322825991b5dc637604567703c9c/automata/tm/dtm.py#L203-L220)

Open _get_next_configuration. Lines 205–207 look up a rule. Scroll to the write and move calls. Follow the value assigned to tape each time.

**What would swapping those two calls change?**

- [ ] A. Only the state name
- [ ] B. The neighboring cell would be overwritten
- [ ] C. Nothing, both calls return a tape

<details>
<summary>Check your reasoning</summary>

**B.** The write acts at the current head. Moving first would replace the next cell and leave the scanned symbol untouched.

</details>

### 1.3 Find the stopping condition

[Inspect lines 240–249](https://github.com/caleb531/automata/blob/04dc1947315f322825991b5dc637604567703c9c/automata/tm/dtm.py#L240-L249)

Read read_input_stepwise from its first yield. A Python generator pauses at yield and resumes on demand. Follow _has_accepted to line 201 and the missing-rule path to line 209.

**Run 001. What stops the machine?**

- [ ] A. It reaches q4
- [ ] B. The generator only yields once
- [ ] C. q1 reads a blank with no rule

<details>
<summary>Check your reasoning</summary>

**C.** The second 0 needs another 1. The lookup returns None, which triggers RejectionException. A trace can end in rejection without entering a final state.

</details>

### Test a new case

Switch to 0101. It has the same counts as 0011. Record the state and symbol where the machine gets stuck.

<details>
<summary>Compare your answer</summary>

After the first pair, q0 sees y and enters q3. That final scan encounters a 0, which has no rule in q3. Order matters.

</details>

## 2. Information theory

[scipy/scipy](https://github.com/scipy/scipy) · [scipy/stats/_entropy.py @ 1a2fbc9](https://github.com/scipy/scipy/blob/1a2fbc9aec1fea1e135fb30e2be5ec39ecabb38c/scipy/stats/_entropy.py#L144-L162) · [Shannon · A Mathematical Theory of Communication, §6](https://web.mit.edu/6.441/spring05/reading/shannon1948.pdf)

Shannon entropy is average surprise. A rare result carries more surprise when it happens, but it rarely contributes. SciPy accepts counts or probabilities and normalizes along the requested axis. We use a single list of two counts.

**Try it** — Create a table with separate rows for 50, 90 and 100 heads in 100 flips. Record the normalized probabilities and entropy in bits.

### 2.1 Start with counts

[Inspect lines 144–152](https://github.com/scipy/scipy/blob/1a2fbc9aec1fea1e135fb30e2be5ec39ecabb38c/scipy/stats/_entropy.py#L144-L152)

Look for the division by the sum of pk. Use the heads slider to generate the counts [90, 10].

**Which other input gives the same result?**

- [ ] A. [90, 1]
- [ ] B. [9, 1]
- [ ] C. [10, 10]

<details>
<summary>Check your reasoning</summary>

**B.** Both [90, 10] and [9, 1] become [0.9, 0.1]. Multiplying every count by a positive constant preserves the distribution.

</details>

### 2.2 Choose the branch

[Inspect lines 153–158](https://github.com/scipy/scipy/blob/1a2fbc9aec1fea1e135fb30e2be5ec39ecabb38c/scipy/stats/_entropy.py#L153-L158)

Trace the path when qk is absent. For a positive probability p, entr contributes −p ln(p). At p = 0 its contribution is defined as zero.

**What happens at 100 heads in 100 flips, using the observed frequencies?**

- [ ] A. Entropy is one bit
- [ ] B. The function divides by zero
- [ ] C. Entropy is zero

<details>
<summary>Check your reasoning</summary>

**C.** The input becomes [1, 0]. Both contributions vanish. Supplying a second distribution qk would select relative entropy instead.

</details>

### 2.3 Check the unit

[Inspect lines 158–162](https://github.com/scipy/scipy/blob/1a2fbc9aec1fea1e135fb30e2be5ec39ecabb38c/scipy/stats/_entropy.py#L158-L162)

The default logarithm is natural, giving nats. Find the division that converts to a different base. Set the slider to 50 and toggle the unit.

**A fair coin has about 0.693 nats. How many bits?**

- [ ] A. 1
- [ ] B. 0.693
- [ ] C. 2

<details>
<summary>Check your reasoning</summary>

**A.** Divide ln(2) by ln(2). Changing units preserves the distribution. At 90% heads, the same calculation gives about 0.469 bits.

</details>

### Test a new case

Predict entropy([1, 1, 1, 1], base=2). Explain how the code changes your counts before taking logs.

<details>
<summary>Compare your answer</summary>

The sum is 4. Each normalized probability is 0.25, contributing 0.5 bit, for 2 bits total.

</details>

## 3. Chainwork

[bitcoin/bitcoin](https://github.com/bitcoin/bitcoin) · [src/node/blockstorage.cpp @ 9cbb313](https://github.com/bitcoin/bitcoin/blob/9cbb313207efe4cb5a72134e82daa72c2477633a/src/node/blockstorage.cpp#L240-L251) · [Nakamoto · Bitcoin: A Peer-to-Peer Electronic Cash System, §§4–5](https://bitcoin.org/bitcoin.pdf)

In this toy model both branches share a parent and meet all validity rules. Each box shows an illustrative work increment. Real increments depend on the target and cannot be picked freely. The repository distinguishes header tracking from full chain validation.

**Try it** — Start from A = [1, 1, 1] and B = [2, 2]. Decrease the first B increment by one. Check the totals before and after.

### 3.1 Read parent pointers

[Inspect lines 240–247](https://github.com/bitcoin/bitcoin/blob/9cbb313207efe4cb5a72134e82daa72c2477633a/src/node/blockstorage.cpp#L240-L247)

In C++, pprev points to the parent. Read the two additions that compute height and cumulative work. GetBlockProof supplies this block’s work.

**How can a shorter branch lead in work?**

- [ ] A. Its blocks contribute more work on average
- [ ] B. It has a smaller block file
- [ ] C. Each height increment counts twice

<details>
<summary>Check your reasoning</summary>

**A.** Height grows by one. Work grows by an amount derived from the block target. The starting example gives 3 versus 4 after the common parent.

</details>

### 3.2 Trace a strict comparison

[Inspect lines 247–251](https://github.com/bitcoin/bitcoin/blob/9cbb313207efe4cb5a72134e82daa72c2477633a/src/node/blockstorage.cpp#L247-L251)

When a best header already exists, the code compares accumulated work. Set both branches to 3 using the controls.

**Does equal work trigger this best_header update?**

- [ ] A. Always
- [ ] B. Only when the header is shorter
- [ ] C. No

<details>
<summary>Check your reasoning</summary>

**C.** The comparison is strict. This particular update retains an existing equal-work header. It does not settle every tie throughout the node.

</details>

### 3.3 Rebuild the totals

[Inspect lines 471–485](https://github.com/bitcoin/bitcoin/blob/9cbb313207efe4cb5a72134e82daa72c2477633a/src/node/blockstorage.cpp#L471-L485)

During loading, the code sorts block indexes by height and rebuilds cumulative work. Locate the sort before the loop.

**Why is increasing height useful here?**

- [ ] A. It verifies every transaction
- [ ] B. Each parent total is ready before its children
- [ ] C. It makes every block equally difficult

<details>
<summary>Check your reasoning</summary>

**B.** A child reads its parent’s accumulated work, so the parent must be processed first. These lines alone do not establish transaction validity.

</details>

### Test a new case

Let the common ancestor have 40 work units. Compute the two totals for A = [1,1,1] and B = [2,2]. Would another +1 on A give a unique winner by work?

<details>
<summary>Compare your answer</summary>

A has 43, B has 44. One more on A gives a tie. The shared 40 never changes their relative ordering.

</details>

## 4. Attention

[harvardnlp/annotated-transformer](https://github.com/harvardnlp/annotated-transformer) · [the_annotated_transformer.py @ debc9fd](https://github.com/harvardnlp/annotated-transformer/blob/debc9fd747bb2123160a98046ad1c2d4da44a567/the_annotated_transformer.py#L519-L528) · [Vaswani et al. · Attention Is All You Need, §3.2, Eq. 1](https://papers.nips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf)

We use one attention head, no dropout, query Q = [x, 2−x], keys [1,0] and [0,1], and scalar values 2 and 8. A dot product multiplies corresponding entries and adds them. We examine one row of the model’s attention matrix.

**Try it** — Compute two scores at x = 0, 1 and 2. Divide the dot products by √2. Apply softmax by dividing each exponential by the sum of both exponentials. Use the weights to average 2 and 8.

### 4.1 Trace the shapes

[Inspect lines 519–522](https://github.com/harvardnlp/annotated-transformer/blob/debc9fd747bb2123160a98046ad1c2d4da44a567/the_annotated_transformer.py#L519-L522)

Start with one query of width 2. The two keys become columns after the transpose. Each query-key dot product is divided by the square root of the key width.

**At x = 2, what are the scaled scores?**

- [ ] A. [2, 0]
- [ ] B. [1.414…, 0]
- [ ] C. [0.5, 0.5]

<details>
<summary>Check your reasoning</summary>

**B.** The dot products are 2 and 0. Divide by √2. These are still scores, so they need not sum to one.

</details>

### 4.2 Hide a future token

[Inspect lines 523–525](https://github.com/harvardnlp/annotated-transformer/blob/debc9fd747bb2123160a98046ad1c2d4da44a567/the_annotated_transformer.py#L523-L525)

Look at the order of masked_fill and softmax. The example uses a large negative value to suppress a masked score. Our simulation assigns that position zero probability.

**At x = 0, hide the second token. Which weights remain?**

- [ ] A. [1, 0]
- [ ] B. [0, 1]
- [ ] C. [0.5, 0.5]

<details>
<summary>Check your reasoning</summary>

**A.** Only the first token is visible. Masking before normalization leaves the visible token with all the weight, even if its raw score was lower.

</details>

### 4.3 Read the return value

[Inspect lines 525–528](https://github.com/harvardnlp/annotated-transformer/blob/debc9fd747bb2123160a98046ad1c2d4da44a567/the_annotated_transformer.py#L525-L528)

Show both tokens and set x = 1. The function returns a pair. Follow the first item into the matrix multiplication and inspect the second item separately.

**With dropout off, what does this row return?**

- [ ] A. 8 and [0, 1]
- [ ] B. 2 and [1, 0]
- [ ] C. 5 and [0.5, 0.5]

<details>
<summary>Check your reasoning</summary>

**C.** Equal scores give equal weights. The output is half of 2 plus half of 8. Changing just the values changes the output while the weights stay fixed.

</details>

### Test a new case

At x = 2, predict what happens if V changes to [2,10] while both tokens stay visible. Use the unrounded weights for your calculation.

<details>
<summary>Compare your answer</summary>

The weights remain about 0.80443 and 0.19557. The new output is 2×0.80443 + 10×0.19557 ≈ 3.565.

</details>

## Final challenge

Pick two repositories. Trace one input through each, then describe one assumption that makes each example work. Explain what would change if that assumption were removed. Cite a line range for each claim.
