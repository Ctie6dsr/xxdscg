/* ============================================================
 * questions_fixed.js
 * 固定题库：充要关系 / 判断题 / 固定选择题
 * 矩阵统一圆括号；单位矩阵用 E；并列矩阵用空格
 * ============================================================ */

(function () {
  'use strict';

  window.LA_randInt = function (a, b) {
    if (b === undefined) { b = a; a = 0; }
    return Math.floor(Math.random() * (b - a + 1)) + a;
  };
  window.randInt = window.LA_randInt;

  window.LA_mkOpts = function (correct, distractors, maxCount) {
    maxCount = maxCount || 4;
    var correctStr = String(correct);
    var list = [{ label: correctStr, why: '' }];
    var seen = {};
    seen[correctStr] = true;

    for (var i = 0; i < distractors.length && list.length < maxCount; i++) {
      var d = distractors[i];
      var label = (d && typeof d === 'object' && d.label !== undefined)
        ? String(d.label) : String(d);
      if (seen[label]) continue;
      seen[label] = true;
      list.push({
        label: label,
        why: (d && typeof d === 'object' && d.why) ? String(d.why) : ''
      });
    }

    var pad = 1;
    while (list.length < maxCount) {
      var cand = '以上都不对' + (pad > 1 ? ' ' + pad : '');
      if (!seen[cand]) { seen[cand] = true; list.push({ label: cand, why: '不是正确结果。' }); }
      pad++;
    }

    for (var k = list.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1));
      var t = list[k]; list[k] = list[j]; list[j] = t;
    }

    var ans = 0;
    for (var p = 0; p < list.length; p++) {
      if (list[p].label === correctStr) { ans = p; break; }
    }
    return { options: list, answer: ans };
  };
  window._mkOpts = window.LA_mkOpts;

  window.FIXED_QUESTIONS = [

    /* ==========================================================
     * 一、充要关系：等价组
     * ========================================================== */
    {
      id: 'rel_eq_inv', type: 'relation',
      items: [
        'n 阶方阵 A 可逆',
        '|A| ≠ 0',
        'r(A) = n',
        'A 满秩',
        'n 元齐次方程组 Ax = 0 只有零解',
        'Ax = b 对任意 n 维 b 有唯一解',
        'A 的列向量组线性无关',
        'A 的行向量组线性无关',
        'A 的特征值全不为 0',
        'A 可经初等行变换化为 n 阶单位矩阵 E',
        'A 可表示为若干 n 阶初等矩阵的乘积',
        'A 为 n 阶实方阵且 A^T A 正定'
      ],
      answer: '↔',
      explain: '以上都是 n 阶方阵 A 可逆的充要条件，注意前提是方阵。'
    },
    {
      id: 'rel_eq_pd', type: 'relation',
      items: [
        'n 阶实对称矩阵 A 正定',
        'A 的全部特征值 λ_i > 0',
        'A 的正惯性指数 p = n',
        'A 与 n 阶单位矩阵 E 合同',
        'A 的各阶顺序主子式全大于 0',
        '存在 n 阶可逆实矩阵 C 使 A = C^T C',
        '存在 n 阶正定实矩阵 B 使 A = B^2',
        'A 的所有主子式全大于 0',
        '∀ x ∈ R^n, x ≠ 0, x^T A x > 0'
      ],
      answer: '↔',
      explain: '实对称矩阵正定的充要条件。顺序主子式全正只对正定是充要的；对半正定不够。'
    },
    {
      id: 'rel_eq_psd', type: 'relation',
      items: [
        'n 阶实对称矩阵 A 半正定',
        'A 的全部特征值 λ_i ≥ 0',
        'A 的负惯性指数为 0',
        '存在实矩阵 C 使 A = C^T C',
        'A 的所有主子式均 ≥ 0',
        '∀ x ∈ R^n, x^T A x ≥ 0'
      ],
      answer: '↔',
      explain: '实对称矩阵半正定的充要条件。注意不能只检查顺序主子式。'
    },
    {
      id: 'rel_eq_nd', type: 'relation',
      items: [
        'n 阶实对称矩阵 A 负定',
        'A 的全部特征值 λ_i < 0',
        '−A 正定',
        'A 的负惯性指数 q = n',
        'A 的奇数阶顺序主子式 < 0，偶数阶顺序主子式 > 0'
      ],
      answer: '↔',
      explain: '负定 ⇔ 特征值全负 ⇔ −A 正定 ⇔ 负惯性指数为 n ⇔ 顺序主子式奇负偶正。'
    },
    {
      id: 'rel_eq_orthdiag', type: 'relation',
      items: [
        'A 为 n 阶实矩阵且实对称',
        '存在 n 阶正交矩阵 Q 使 Q^T A Q = Λ（对角阵）',
        'A 有 n 个线性无关的特征向量且不同特征值的特征向量正交',
        'A 的特征子空间两两正交且维数和为 n'
      ],
      answer: '↔',
      explain: '实对称矩阵必可正交相似对角化（谱定理）。'
    },
    {
      id: 'rel_eq_diag', type: 'relation',
      items: [
        'n 阶方阵 A 可相似对角化',
        'A 有 n 个线性无关的特征向量',
        'A 的每个特征值的几何重数等于代数重数',
        'A 的最小多项式无重根'
      ],
      answer: '↔',
      explain: '可相似对角化的充要条件。'
    },
    {
      id: 'rel_eq_cong', type: 'relation',
      items: [
        'n 阶实对称矩阵 A 与 B 合同',
        'A 与 B 有相同的正、负惯性指数',
        '存在 n 阶可逆矩阵 C 使 C^T A C = B'
      ],
      answer: '↔',
      explain: '实对称矩阵合同的充要条件。'
    },
    {
      id: 'rel_eq_orthsim', type: 'relation',
      items: [
        'n 阶实对称矩阵 A 与 B 正交相似',
        'A 与 B 有相同的特征值',
        '存在 n 阶正交矩阵 Q 使 Q^T A Q = B'
      ],
      answer: '↔',
      explain: '实对称矩阵正交相似 ⇔ 特征值完全相同。'
    },
    {
      id: 'rel_eq_dep', type: 'relation',
      items: [
        '向量组 α1,…,αs 线性相关',
        '存在不全为 0 的数 k_i 使 Σ k_i α_i = 0',
        '至少有一个向量可由其余向量线性表示',
        'r(α1,…,αs) < s'
      ],
      answer: '↔',
      explain: '线性相关的等价刻画。'
    },
    {
      id: 'rel_eq_indep', type: 'relation',
      items: [
        '向量组 α1,…,αs 线性无关',
        'Σ k_i α_i = 0 只能推出 k_i 全为 0',
        'r(α1,…,αs) = s',
        '任一向量都不能由其余向量线性表示'
      ],
      answer: '↔',
      explain: '线性无关的等价刻画。'
    },
    {
      id: 'rel_eq_homog0', type: 'relation',
      items: [
        'm×n 实矩阵 A 的齐次方程组 Ax=0 只有零解',
        'r(A) = n',
        'A 的列向量组线性无关',
        'A 列满秩'
      ],
      answer: '↔',
      explain: 'Ax=0 只有零解 ⇔ 列满秩 r(A)=n ⇔ 列向量组线性无关。'
    },
    {
      id: 'rel_eq_solve', type: 'relation',
      items: [
        'm×n 矩阵 A 的线性方程组 Ax=b 有解',
        'r(A) = r(A b)',
        'b 可由 A 的列向量组线性表示',
        'b ∈ Col(A)'
      ],
      answer: '↔',
      explain: '线性方程组有解的充要条件。'
    },
    {
      id: 'rel_eq_unique', type: 'relation',
      items: [
        'n 元线性方程组 Ax=b 有唯一解',
        'r(A) = r(A b) = n',
        'b 可由 A 的列向量组唯一线性表示'
      ],
      answer: '↔',
      explain: 'Ax=b 有唯一解 ⇔ 系数矩阵满秩且增广矩阵同秩。'
    },
    {
      id: 'rel_eq_nilpotent', type: 'relation',
      items: [
        'n 阶方阵 A 为幂零矩阵（存在 k 使 A^k=0）',
        'A 的特征值全为 0',
        'A 的特征多项式为 λ^n'
      ],
      answer: '↔',
      explain: '有限维方阵幂零 ⇔ 特征值全为 0。'
    },
    {
      id: 'rel_eq_orthmat', type: 'relation',
      items: [
        'n 阶实矩阵 A 为正交矩阵',
        'A^T A = E',
        'A 的列向量组为标准正交组'
      ],
      answer: '↔',
      explain: '正交矩阵的定义等价条件。'
    },
    {
      id: 'rel_eq_fullcol_ata', type: 'relation',
      items: [
        'm×n 实矩阵 A 列满秩',
        'A^T A 正定',
        'A^T A 可逆'
      ],
      answer: '↔',
      explain: '对实矩阵 A，A^T A 正定 ⇔ A 列满秩 ⇔ A^T A 可逆。'
    },
    {
      id: 'rel_eq_pd_cong', type: 'relation',
      items: [
        'n 阶实对称矩阵 A 正定',
        'A 与 n 阶单位矩阵 E 合同',
        'A 的正惯性指数为 n'
      ],
      answer: '↔',
      explain: '实对称正定 ⇔ 正惯性指数为 n ⇔ 与 E 合同。'
    },
    {
      id: 'rel_eq_sym_def', type: 'relation',
      items: ['n 阶实矩阵 A 为实对称矩阵', 'A^T = A'],
      answer: '↔',
      explain: '实对称矩阵的定义就是 A^T=A 且元素为实数。'
    },
    {
      id: 'rel_eq_inv_astar', type: 'relation',
      items: ['n 阶方阵 A 可逆', 'A 的伴随矩阵 A* 可逆', '|A*| ≠ 0'],
      answer: '↔',
      explain: 'A 可逆 ⇔ |A|≠0 ⇔ |A*|=|A|^{n−1}≠0 ⇔ A* 可逆。'
    },

    /* ==========================================================
     * 二、充要关系：易混 / 单向 / 互不推出
     * ========================================================== */
    {
      id: 'rd_sym_inv_pd', type: 'relation',
      items: ['n 阶实对称矩阵 A 可逆', 'n 阶实对称矩阵 A 正定'],
      answer: '←',
      explain: '正定 ⇒ 特征值全正 ⇒ 行列式非零 ⇒ 可逆；可逆不一定正定（如 −E）。'
    },
    {
      id: 'rd_pd_inv', type: 'relation',
      items: ['n 阶实对称矩阵 A 正定', 'n 阶实对称矩阵 A 可逆'],
      answer: '→',
      explain: '正定 ⇒ 可逆；反之不成立。'
    },
    {
      id: 'rd_pd_psd', type: 'relation',
      items: ['n 阶实对称矩阵 A 正定', 'n 阶实对称矩阵 A 半正定'],
      answer: '→',
      explain: '正定是更强条件，正定 ⇒ 半正定，反之不成立。'
    },
    {
      id: 'rd_psd_inv', type: 'relation',
      items: ['n 阶实对称矩阵 A 半正定', 'n 阶实对称矩阵 A 可逆'],
      answer: '≠',
      explain: '半正定可能有零特征值而不一定可逆；可逆也不一定半正定。'
    },
    {
      id: 'rd_pd_diagpos', type: 'relation',
      items: ['n 阶实对称矩阵 A 正定', 'A 的主对角元全大于 0'],
      answer: '→',
      explain: '正定 ⇒ 主对角元全正（取 x=e_i）；反之不成立，反例 ((1, 2), (2, 1))。'
    },
    {
      id: 'rd_pd_order', type: 'relation',
      items: ['n 阶实对称矩阵 A 正定', 'A 的各阶顺序主子式全大于 0'],
      answer: '↔',
      explain: '实对称矩阵正定 ⇔ 各阶顺序主子式全大于 0。'
    },
    {
      id: 'rd_psd_minors', type: 'relation',
      items: ['n 阶实对称矩阵 A 半正定', 'A 的所有主子式均 ≥ 0'],
      answer: '↔',
      explain: '半正定要求所有主子式非负；仅顺序主子式非负不够。'
    },
    {
      id: 'rd_psd_order_only', type: 'relation',
      items: ['n 阶实对称矩阵 A 半正定', 'A 的各阶顺序主子式全非负'],
      answer: '←',
      explain: '半正定 ⇒ 所有主子式非负 ⇒ 顺序主子式非负；但顺序主子式非负不能推出半正定（反例 diag(0,−1)）。'
    },
    {
      id: 'rd_sym_diag', type: 'relation',
      items: ['n 阶实对称矩阵 A', 'n 阶方阵 A 可对角化'],
      answer: '→',
      explain: '实对称 ⇒ 必可（正交）相似对角化；可对角化不一定对称。'
    },
    {
      id: 'rd_sym_real_eig', type: 'relation',
      items: ['n 阶实对称矩阵 A', 'A 的特征值全为实数'],
      answer: '→',
      explain: '实对称 ⇒ 特征值全实；特征值全实的矩阵不一定对称。'
    },
    {
      id: 'rd_sim_eig', type: 'relation',
      items: ['n 阶实方阵 A 与 B 相似', 'A 与 B 有相同的特征值'],
      answer: '→',
      explain: '相似 ⇒ 特征值相同；特征值相同不一定相似。'
    },
    {
      id: 'rd_cong_sim_sym', type: 'relation',
      items: ['n 阶实对称矩阵 A 与 B 相似', 'A 与 B 合同'],
      answer: '→',
      explain: '实对称矩阵相似 ⇒ 特征值相同 ⇒ 正负惯性指数相同 ⇒ 合同；合同不一定相似。'
    },
    {
      id: 'rd_cong_sim_gen', type: 'relation',
      items: ['n 阶实方阵 A 与 B 合同', 'n 阶实方阵 A 与 B 相似'],
      answer: '≠',
      explain: '一般实方阵合同与相似互不包含；只有实对称矩阵中相似可推出合同。'
    },
    {
      id: 'rd_fA_lambda', type: 'relation',
      items: ['n 阶方阵 A 满足 f(A)=0', 'λ 为 A 的任意特征值，则 f(λ)=0'],
      answer: '→',
      explain: '若 f(A)=0，对任意特征值 λ（对应特征向量 x≠0），f(A)x=f(λ)x=0 ⇒ f(λ)=0；反之不成立。'
    },
    {
      id: 'rd_single_lambda_fA', type: 'relation',
      items: ['A 的某个特征值 λ 满足 f(λ)=0', 'n 阶方阵 A 满足 f(A)=0'],
      answer: '←',
      explain: 'f(A)=0 ⇒ 任意特征值都满足 f(λ)=0，所以右推左；但单个特征值满足不能推出 f(A)=0。'
    },
    {
      id: 'rd_idem_diag', type: 'relation',
      items: ['n 阶方阵 A 满足 A^2=A', 'n 阶方阵 A 可对角化'],
      answer: '→',
      explain: '幂等矩阵最小多项式整除 x^2−x，无重根，故可对角化；可对角化不一定幂等。'
    },
    {
      id: 'rd_vecgrp_equiv_rank', type: 'relation',
      items: ['向量组 A 与向量组 B 等价', 'r(A)=r(B)'],
      answer: '→',
      explain: '向量组等价 ⇒ 秩相同；秩相同不一定等价，还需 r(A)=r(B)=r(A B)。'
    },
    {
      id: 'rd_orth_inv', type: 'relation',
      items: ['n 阶实矩阵 A 为正交矩阵', 'n 阶实矩阵 A 可逆'],
      answer: '→',
      explain: '正交矩阵必可逆（|A|=±1）；可逆矩阵不一定正交。'
    },
    {
      id: 'rd_pd_A2', type: 'relation',
      items: ['n 阶实对称矩阵 A 正定', 'A^2 正定'],
      answer: '↔',
      explain: 'A 正定 ⇔ 特征值全正 ⇔ A^2 特征值 λ_i^2 全正且 A^2 实对称，故 A^2 正定。'
    },
    {
      id: 'rd_pd_invpd', type: 'relation',
      items: ['n 阶实对称矩阵 A 正定', 'A^{-1} 正定'],
      answer: '↔',
      explain: 'A 正定 ⇒ 特征值全正 ⇒ A^{-1} 特征值 1/λ_i 全正且对称 ⇒ A^{-1} 正定。'
    },
    {
      id: 'rd_orthdiag_sym', type: 'relation',
      items: ['n 阶实矩阵 A 为实对称矩阵', 'A 可正交相似对角化'],
      answer: '↔',
      explain: '实对称 ⇔ 可正交相似对角化（实矩阵）。'
    },
    {
      id: 'rd_fullcol_zerosol', type: 'relation',
      items: ['m×n 实矩阵 A 列满秩', '齐次方程组 Ax=0 只有零解'],
      answer: '↔',
      explain: 'Ax=0 只有零解 ⇔ A 列满秩 ⇔ 列向量组线性无关。'
    },
    {
      id: 'rd_colfull_ata_inv', type: 'relation',
      items: ['m×n 实矩阵 A 列满秩', 'A^T A 可逆'],
      answer: '↔',
      explain: 'A 列满秩 ⇔ A^T A 正定 ⇔ A^T A 可逆。'
    },
    {
      id: 'rd_sym_AT', type: 'relation',
      items: ['n 阶实矩阵 A 为实对称矩阵', 'A^T=A'],
      answer: '↔',
      explain: '实对称矩阵定义即 A^T=A。'
    },
    {
      id: 'rd_Astar_rank', type: 'relation',
      items: ['n 阶方阵 A 满足 r(A)=n', 'A 的伴随矩阵 A* 满足 r(A*)=n'],
      answer: '↔',
      explain: 'r(A)=n ⇔ A 可逆 ⇔ A* 可逆 ⇔ r(A*)=n。'
    },
    {
      id: 'rd_ab_e_ba_e', type: 'relation',
      items: ['A B 为同阶方阵且 AB=E', 'BA=E'],
      answer: '↔',
      explain: '同阶方阵 AB=E 可推出 A B 可逆且互为逆矩阵，故 BA=E。'
    },

    /* ==========================================================
     * 三、判断题：行列式
     * ========================================================== */
    { id: 'j_det_01', type: 'judge', q: '行列式交换两行，行列式变号。', answer: '对', explain: '交换两行（列）行列式反号。' },
    { id: 'j_det_02', type: 'judge', q: '若 n 阶方阵 A 有两行成比例，则 |A|=0。', answer: '对', explain: '两行成比例 ⇒ 行向量组线性相关 ⇒ 行列式为 0。' },
    { id: 'j_det_03', type: 'judge', q: '若 n 阶方阵 A 的某一行全为 0，则 |A|=0。', answer: '对', explain: '含零行的行列式为 0。' },
    { id: 'j_det_04', type: 'judge', q: '若 A 为 n 阶方阵，则 |kA|=k|A|。', answer: '错', explain: '应为 |kA|=k^n|A|，不是 k|A|（除非 n=1）。' },
    { id: 'j_det_05', type: 'judge', q: '若 A 为 n 阶方阵，则 |A^T|=|A|。', answer: '对', explain: '转置不改变行列式。' },
    { id: 'j_det_06', type: 'judge', q: '两个同阶方阵乘积的行列式等于它们行列式的乘积。', answer: '对', explain: '|AB|=|A||B|（A B 同阶方阵）。' },
    { id: 'j_det_07', type: 'judge', q: '行列式某一行乘以常数 k，行列式值不变。', answer: '错', explain: '某一行乘 k，行列式值也乘 k。' },
    { id: 'j_det_08', type: 'judge', q: '上三角矩阵的行列式等于其主对角元之积。', answer: '对', explain: '三角矩阵的行列式等于主对角线元素乘积。' },
    { id: 'j_det_09', type: 'judge', q: '把行列式某一行加上另一行的 k 倍，行列式的值不变。', answer: '对', explain: '这是行列式的倍加行变换性质。' },
    { id: 'j_det_10', type: 'judge', q: '若 n 阶方阵 A 可逆，则 |A^{-1}|=|A|。', answer: '错', explain: '|A^{-1}|=1/|A|，不是 |A|。' },
    { id: 'j_det_11', type: 'judge', q: '若 A B 为 n 阶方阵，则 |A+B|=|A|+|B|。', answer: '错', explain: '行列式对加法一般没有分配律，反例：A=E，B=−E。' },
    { id: 'j_det_12', type: 'judge', q: '行列式的某一行可以提到行列式符号外面。', answer: '对', explain: '某一行有公因子 k，可提出 k。' },
    { id: 'j_det_13', type: 'judge', q: '若 A 为奇数阶反对称矩阵，则 |A|=0。', answer: '对', explain: 'A^T=−A ⇒ |A|=|A^T|=|−A|=(−1)^n|A|=−|A| ⇒ |A|=0。' },
    { id: 'j_det_14', type: 'judge', q: '若 A 为 n 阶方阵且 A^2=A，则 |A|=0 或 1。', answer: '对', explain: '由 A^2=A 得 |A|^2=|A|，故 |A|=0 或 1。' },
    { id: 'j_det_15', type: 'judge', q: '若 n 阶方阵 A 的列向量组线性相关，则 |A|=0。', answer: '对', explain: '列相关 ⇔ 秩<n ⇔ 行列式为 0。' },
    { id: 'j_det_16', type: 'judge', q: '副对角线上三角矩阵的行列式等于副对角线元素乘积（不考虑符号）。', answer: '错', explain: '还应乘上排列逆序数对应的符号 (−1)^{n(n−1)/2}。' },

    /* ==========================================================
     * 四、判断题：矩阵与秩
     * ========================================================== */
    { id: 'j_mat_01', type: 'judge', q: '两个可逆矩阵的和仍然是可逆矩阵。', answer: '错', explain: '反例：E 与 −E 均可逆，但 E+(−E)=0 不可逆。' },
    { id: 'j_mat_02', type: 'judge', q: '若 A B 为同阶方阵且 AB=E，则 BA=E。', answer: '对', explain: '方阵情形下 AB=E 即 A B 互为逆矩阵，故 BA=E。' },
    { id: 'j_mat_03', type: 'judge', q: '若 n 阶方阵 A 满足 A^2=0，则 A=0。', answer: '错', explain: '反例 ((0, 1), (0, 0)) 平方为零矩阵但本身非零。' },
    { id: 'j_mat_04', type: 'judge', q: '若 n 阶方阵 A 满足 r(A)=n−1（n≥2），则其伴随矩阵的秩 r(A*)=1。', answer: '对', explain: 'r(A)=n 时 r(A*)=n；r(A)=n−1 时 r(A*)=1；r(A)<n−1 时 r(A*)=0。' },
    { id: 'j_mat_05', type: 'judge', q: '初等行变换不改变矩阵的秩。', answer: '对', explain: '初等变换可逆，不改变行空间/列空间维数，故秩不变。' },
    { id: 'j_mat_06', type: 'judge', q: '若 A 可逆，则其伴随矩阵 A* 也可逆。', answer: '对', explain: '|A*|=|A|^{n−1}≠0，故 A* 可逆。' },
    { id: 'j_mat_07', type: 'judge', q: '两个对称矩阵的乘积仍是对称矩阵。', answer: '错', explain: '仅当 AB=BA 时才对称；一般 (AB)^T=B^T A^T=BA≠AB。' },
    { id: 'j_mat_08', type: 'judge', q: '两个上三角矩阵的乘积仍然是上三角矩阵。', answer: '对', explain: '上三角矩阵乘法封闭。' },
    { id: 'j_mat_09', type: 'judge', q: '对任意同型矩阵 A B，都有 r(AB)≤min(r(A),r(B))。', answer: '对', explain: '乘积矩阵的秩不超过任一因子的秩。' },
    { id: 'j_mat_10', type: 'judge', q: '对任意同型矩阵 A B，都有 r(A+B)≤r(A)+r(B)。', answer: '对', explain: 'A+B 的列空间包含于 Col(A)+Col(B)，故秩满足次可加性。' },
    { id: 'j_mat_11', type: 'judge', q: '若 A 为 m×n 矩阵，则 r(A^T)=r(A)。', answer: '对', explain: '矩阵的行秩等于列秩。' },
    { id: 'j_mat_12', type: 'judge', q: '初等矩阵一定是对称矩阵。', answer: '错', explain: '交换两行的初等矩阵是对称的，但倍加型初等矩阵一般不不对称。' },
    { id: 'j_mat_13', type: 'judge', q: '任意可逆矩阵都可以表示为若干初等矩阵的乘积。', answer: '对', explain: '可逆矩阵可经初等行变换化为 E，对应初等矩阵乘积。' },
    { id: 'j_mat_14', type: 'judge', q: '若 A 为 n 阶方阵且 r(A)=1，则 A 可以写成两个列向量的乘积 αβ^T。', answer: '对', explain: '秩 1 矩阵的列空间 1 维，可分解为 αβ^T。' },
    { id: 'j_mat_15', type: 'judge', q: '若 A B 为 n 阶方阵且 AB=0，则必有 A=0 或 B=0。', answer: '错', explain: '反例：A=((1, 0), (0, 0))，B=((0, 0), (0, 1))，AB=0 但均非零。' },
    { id: 'j_mat_16', type: 'judge', q: '若 n 阶方阵 A 满足 A^2=A，则 A 必可对角化。', answer: '对', explain: '幂等矩阵最小多项式整除 x^2−x，无重根，故可对角化。' },
    { id: 'j_mat_17', type: 'judge', q: '转置矩阵不改变矩阵的迹（对同阶方阵）。', answer: '对', explain: 'tr(A^T)=tr(A)。' },
    { id: 'j_mat_18', type: 'judge', q: '若 A B 同阶方阵，则 tr(AB)=tr(BA)。', answer: '对', explain: '迹具有轮换不变性。' },
    { id: 'j_mat_19', type: 'judge', q: '若 A 为实方阵且 A^T A=0，则 A=0。', answer: '对', explain: '取迹得 Σ a_ij^2=0，故所有元素为 0。' },
    { id: 'j_mat_20', type: 'judge', q: '分块对角矩阵的秩等于各对角块秩之和。', answer: '对', explain: '分块对角矩阵行/列空间维数直接相加。' },

    /* ==========================================================
     * 五、判断题：向量组与线性空间
     * ========================================================== */
    { id: 'j_vec_01', type: 'judge', q: '若向量组 α1,α2,α3 线性无关，则 α1,α2 也线性无关。', answer: '对', explain: '无关向量组的任意部分组仍线性无关。' },
    { id: 'j_vec_02', type: 'judge', q: '若向量组 α1,…,αs 线性相关，则其中任意向量都可由其余向量线性表示。', answer: '错', explain: '线性相关只保证至少有一个向量可由其余表示，不一定任意一个。' },
    { id: 'j_vec_03', type: 'judge', q: 'n 维空间中任意 n+1 个向量必定线性相关。', answer: '对', explain: 'n 维空间中任意 n+1 个向量必线性相关。' },
    { id: 'j_vec_04', type: 'judge', q: '两个秩相同的向量组一定等价。', answer: '错', explain: '秩相同不一定向量组等价，还需 r(A)=r(B)=r(A B)。' },
    { id: 'j_vec_05', type: 'judge', q: '若向量组中任意两个向量线性无关，则整个向量组线性无关。', answer: '错', explain: '反例：(1,0),(0,1),(1,1) 两两无关但三者相关。' },
    { id: 'j_vec_06', type: 'judge', q: '包含零向量的向量组一定线性相关。', answer: '对', explain: '零向量取系数 1、其余取 0 即得非平凡线性组合为零。' },
    { id: 'j_vec_07', type: 'judge', q: '若 α,β 线性无关，则 α+β 与 α−β 也线性无关。', answer: '对', explain: '若 k1(α+β)+k2(α−β)=0，整理得 (k1+k2)α+(k1−k2)β=0，得 k1=k2=0。' },
    { id: 'j_vec_08', type: 'judge', q: '向量组的任意极大线性无关组所含向量的个数相同。', answer: '对', explain: '都等于该向量组的秩。' },
    { id: 'j_vec_10', type: 'judge', q: '若向量组 α1,…,αs 线性无关，则其中任意两个向量都不成比例。', answer: '对', explain: '成比例则二者线性相关，与整体无关矛盾。' },
    { id: 'j_vec_11', type: 'judge', q: '向量组的秩等于其任意极大线性无关组所含向量的个数。', answer: '对', explain: '这是向量组秩的定义。' },
    { id: 'j_vec_12', type: 'judge', q: '若向量组 A 可由向量组 B 线性表示，则 r(A)≤r(B)。', answer: '对', explain: '被表示向量组的秩不超过表示向量组的秩。' },
    { id: 'j_vec_13', type: 'judge', q: '若 r(A)=r(B)=r(A B)，则向量组 A 与向量组 B 等价。', answer: '对', explain: '这是向量组等价的充要条件。' },
    { id: 'j_vec_14', type: 'judge', q: '线性空间中任意两个子空间的并集仍是子空间。', answer: '错', explain: '一般子空间的并集对加法不封闭；交与和才是子空间。' },
    { id: 'j_vec_15', type: 'judge', q: '线性空间中任意两个子空间的交集仍是子空间。', answer: '对', explain: '子空间交对加法、数乘封闭。' },
    { id: 'j_vec_16', type: 'judge', q: '若向量组 α1,…,αs 可由 β1,…,βt 线性表示，且 s>t，则 α1,…,αs 必线性相关。', answer: '对', explain: '秩不超过 t<s，故相关。' },
    { id: 'j_vec_17', type: 'judge', q: '一个线性空间的任意两组基所含向量个数相同。', answer: '对', explain: '基所含向量个数等于空间维数。' },
    { id: 'j_vec_18', type: 'judge', q: '单个非零向量构成的向量组是线性无关的。', answer: '对', explain: 'kα=0 且 α≠0 ⇒ k=0。' },
    { id: 'j_vec_19', type: 'judge', q: '若向量组 α1,…,αs 线性无关，则添加任意向量后仍线性无关。', answer: '错', explain: '若添加的向量可由原组表示，则新组线性相关。' },
    { id: 'j_vec_20', type: 'judge', q: '子空间的维数不超过母空间的维数。', answer: '对', explain: '子空间的基可扩充为母空间的基。' },

    /* ==========================================================
     * 六、判断题：线性方程组
     * ========================================================== */
    { id: 'j_sys_01', type: 'judge', q: 'n 元线性方程组 Ax=b 有解当且仅当 r(A)=r(A b)。', answer: '对', explain: '系数矩阵与增广矩阵同秩是有解的充要条件。' },
    { id: 'j_sys_02', type: 'judge', q: '设 A 为 m×n (m>n) 实矩阵，若 Ax=0 只有零解，则 Ax=b 对任意 m 维 b 都有唯一解。', answer: '错', explain: '列满秩只保证至多一个解，m>n 时对任意 b 不保证有解（还需 b∈Col(A)）。' },
    { id: 'j_sys_03', type: 'judge', q: '齐次线性方程组 Ax=0 的解集构成一个线性空间。', answer: '对', explain: '齐次解对加法、数乘封闭，构成解空间。' },
    { id: 'j_sys_04', type: 'judge', q: '非齐次线性方程组 Ax=b 的解集构成一个线性空间。', answer: '错', explain: 'Ax=b 的解集是仿射集，不包含零向量（除非 b=0）。' },
    { id: 'j_sys_05', type: 'judge', q: '方程个数小于未知量个数的齐次线性方程组必有无穷多解。', answer: '对', explain: 'm<n 时 r(A)≤m<n，必有非零解，故无穷多解。' },
    { id: 'j_sys_06', type: 'judge', q: '方程个数小于未知量个数的非齐次线性方程组必有无穷多解。', answer: '错', explain: '可能无解（r(A)<r(A b)）。' },
    { id: 'j_sys_07', type: 'judge', q: '齐次方程组 Ax=0 的基础解系含 n−r(A) 个向量。', answer: '对', explain: '解空间维数 = n−r(A)。' },
    { id: 'j_sys_08', type: 'judge', q: '若 Ax=b 有两个不同解 η1,η2，则 η1−η2 是 Ax=0 的解。', answer: '对', explain: 'A(η1−η2)=b−b=0。' },
    { id: 'j_sys_09', type: 'judge', q: '若 η 是 Ax=b 的解，ξ 是 Ax=0 的解，则 η+ξ 是 Ax=b 的解。', answer: '对', explain: 'A(η+ξ)=b+0=b。' },
    { id: 'j_sys_10', type: 'judge', q: '若 A 为 n 阶方阵且 |A|≠0，则 Ax=b 有唯一解。', answer: '对', explain: 'A 可逆，解为 x=A^{-1}b。' },
    { id: 'j_sys_11', type: 'judge', q: '克拉默法则适用于方程个数等于未知量个数且系数行列式非零的线性方程组。', answer: '对', explain: '这是克拉默法则的适用条件。' },
    { id: 'j_sys_12', type: 'judge', q: '齐次线性方程组的任意两个解的线性组合仍是解。', answer: '对', explain: '齐次解空间对线性组合封闭。' },
    { id: 'j_sys_13', type: 'judge', q: '非齐次线性方程组的任意两个解的线性组合仍是解。', answer: '错', explain: 'A(k1η1+k2η2)=(k1+k2)b，仅当 k1+k2=1 时才是解。' },
    { id: 'j_sys_14', type: 'judge', q: '若 Ax=0 只有零解，则 r(A) 等于未知量个数。', answer: '对', explain: '只有零解 ⇔ 列满秩 ⇔ r(A)=n。' },
    { id: 'j_sys_15', type: 'judge', q: '线性方程组 Ax=b 无解的充要条件是 r(A)<r(A b)。', answer: '对', explain: '增广矩阵秩大于系数矩阵秩时无解。' },
    { id: 'j_sys_16', type: 'judge', q: '若线性方程组 Ax=b 有两个不同解，则它必有无穷多解。', answer: '对', explain: '通解 η + k(η1−η2) 含自由参数，无穷多。' },

    /* ==========================================================
     * 七、判断题：特征值与特征向量
     * ========================================================== */
    { id: 'j_eig_01', type: 'judge', q: '属于不同特征值的特征向量必线性无关。', answer: '对', explain: '特征值的基本性质，对所有方阵成立。' },
    { id: 'j_eig_02', type: 'judge', q: '实对称矩阵属于不同特征值的特征向量必正交。', answer: '对', explain: '实对称矩阵谱定理性质。' },
    { id: 'j_eig_03', type: 'judge', q: '设 A 为 n 阶方阵且 f(A)=0，则 A 的任意特征值 λ 都满足 f(λ)=0。', answer: '对', explain: 'Ax=λx ⇒ f(A)x=f(λ)x=0 ⇒ f(λ)=0。' },
    { id: 'j_eig_04', type: 'judge', q: '若 n 阶方阵 A 的某个特征值 λ 满足 f(λ)=0，则必有 f(A)=0。', answer: '错', explain: '单个特征值满足方程不能推出矩阵方程。' },
    { id: 'j_eig_05', type: 'judge', q: '若 n 阶方阵 A 的特征值全为 0，则 A 必为零矩阵。', answer: '错', explain: '反例 ((0, 1), (0, 0))，特征值全 0 但非零。' },
    { id: 'j_eig_06', type: 'judge', q: '若 n 阶方阵 A 的特征值全为 0，则 A 必为幂零矩阵。', answer: '对', explain: '由 Cayley-Hamilton 定理，A^n=0。' },
    { id: 'j_eig_07', type: 'judge', q: '若 n 阶方阵 A 可逆且特征值全为实数，则 A 必可对角化。', answer: '错', explain: '特征值全实不保证几何重数=代数重数，如 ((1, 1), (0, 1))。' },
    { id: 'j_eig_08', type: 'judge', q: '实对称矩阵属于同一特征值的任意两个特征向量必正交。', answer: '错', explain: '只有属于不同特征值的特征向量才一定正交；同一特征值的特征向量不一定正交。' },
    { id: 'j_eig_09', type: 'judge', q: 'n 阶方阵 A 的迹等于其特征值之和（含重数）。', answer: '对', explain: 'tr(A)=Σλ_i。' },
    { id: 'j_eig_10', type: 'judge', q: 'n 阶方阵 A 的行列式等于其特征值之积（含重数）。', answer: '对', explain: '|A|=Πλ_i。' },
    { id: 'j_eig_11', type: 'judge', q: 'n 阶方阵 A 可相似对角化当且仅当每个特征值的几何重数等于代数重数。', answer: '对', explain: '可对角化的充要条件。' },
    { id: 'j_eig_12', type: 'judge', q: '若 n 阶方阵 A 有 n 个线性无关的特征向量，则 A 必可相似对角化。', answer: '对', explain: '这 n 个特征向量可组成可逆矩阵 P，使 P^{-1}AP 为对角阵。' },
    { id: 'j_eig_13', type: 'judge', q: '特征向量不能为零向量。', answer: '对', explain: '定义要求 Ax=λx 中 x≠0。' },
    { id: 'j_eig_14', type: 'judge', q: '若 A 可逆，则 0 不可能是 A 的特征值。', answer: '对', explain: '特征值乘积为 |A|≠0，故无零特征值。' },
    { id: 'j_eig_15', type: 'judge', q: '若 λ 是 A 的特征值，则 λ^2 是 A^2 的特征值。', answer: '对', explain: 'Ax=λx ⇒ A^2x=λ^2x。' },
    { id: 'j_eig_16', type: 'judge', q: '若 λ 是 A 的特征值且 A 可逆，则 1/λ 是 A^{-1} 的特征值。', answer: '对', explain: 'Ax=λx ⇒ A^{-1}x=(1/λ)x。' },
    { id: 'j_eig_17', type: 'judge', q: '若 λ 是 A 的特征值，则 λ+c 是 A+cE 的特征值。', answer: '对', explain: '(A+cE)x=(λ+c)x。' },
    { id: 'j_eig_18', type: 'judge', q: '若 A 的特征值全为实数且互不相同，则 A 必可对角化。', answer: '对', explain: 'n 个不同特征值对应 n 个线性无关特征向量。' },
    { id: 'j_eig_19', type: 'judge', q: '实对称矩阵的特征值一定是实数。', answer: '对', explain: '实对称矩阵特征多项式根全实。' },
    { id: 'j_eig_20', type: 'judge', q: '正交矩阵的特征值一定是实数。', answer: '错', explain: '例如旋转矩阵的特征值可能不是实数。' },
    { id: 'j_eig_21', type: 'judge', q: '若 A 与 B 相似，则 A 与 B 有相同的特征多项式。', answer: '对', explain: '|λE−P^{-1}AP|=|P^{-1}(λE−A)P|=|λE−A|。' },
    { id: 'j_eig_22', type: 'judge', q: '特征子空间 V_λ = {x | Ax=λx} 是线性空间。', answer: '对', explain: '同一特征值的特征向量加零向量构成子空间。' },

    /* ==========================================================
     * 八、判断题：相似、合同、对角化、QR
     * ========================================================== */
    { id: 'j_rel_01', type: 'judge', q: '任意 n 阶实方阵都可以相似于对角矩阵。', answer: '错', explain: '只有可对角化矩阵才行；实对称矩阵必可，但一般实方阵不一定。' },
    { id: 'j_rel_02', type: 'judge', q: '任意 n 阶实对称矩阵都可以正交相似于对角矩阵。', answer: '对', explain: '实对称矩阵谱定理。' },
    { id: 'j_rel_04', type: 'judge', q: '任意 n 阶实方阵在实数域内都可以相似于上三角矩阵。', answer: '错', explain: '例如旋转矩阵 ((0, −1), (1, 0)) 在实数域不可上三角化。' },
    { id: 'j_rel_05', type: 'judge', q: '任意可逆实矩阵都合同于单位矩阵 E。', answer: '错', explain: '合同于 E 等价于正定且对称，一般可逆实矩阵未必对称、未必正定。' },
    { id: 'j_rel_06', type: 'judge', q: '任意列满秩实矩阵 A 都存在 QR 分解 A=QR，其中 Q 的列向量正交，R 是可逆上三角矩阵。', answer: '对', explain: '列满秩矩阵可作 QR 分解，R 为可逆上三角矩阵。' },
    { id: 'j_rel_07', type: 'judge', q: '任意实方阵 A 都有 A^T A 正定。', answer: '错', explain: '仅当 A 列满秩时 A^T A 正定；A 奇异时只是半正定。' },
    { id: 'j_rel_10', type: 'judge', q: '若两个 n 阶实对称矩阵相似，则它们必合同。', answer: '对', explain: '实对称相似 ⇒ 特征值相同 ⇒ 正负惯性指数相同 ⇒ 合同。' },
    { id: 'j_rel_11', type: 'judge', q: '若两个 n 阶实对称矩阵合同，则它们必相似。', answer: '错', explain: '合同只保证惯性指数相同，特征值不一定相同。' },
    { id: 'j_rel_13', type: 'judge', q: '矩阵相似关系的不变量包括迹、行列式、特征值和秩。', answer: '对', explain: '相似矩阵有相同的特征多项式，因此迹、行列式、特征值、秩均相同。' },
    { id: 'j_rel_15', type: 'judge', q: '实对称矩阵合同的充要条件是正、负惯性指数相同。', answer: '对', explain: '这是实对称矩阵合同的惯性指数判定定理。' },
    { id: 'j_rel_16', type: 'judge', q: '实对称矩阵正交相似的充要条件是特征值相同。', answer: '对', explain: '实对称矩阵可正交对角化，特征值相同即可由同一个对角阵联系。' },
    { id: 'j_rel_17', type: 'judge', q: '若 A 为可逆实矩阵，则 A 与 A^T 相似。', answer: '对', explain: '任意方阵与其转置相似。' },
    { id: 'j_rel_18', type: 'judge', q: '若 A 与 B 合同且可逆，则 A^T 与 B^T 也合同。', answer: '对', explain: 'B=C^T A C ⇒ B^T=C^T A^T C。' },
    { id: 'j_rel_19', type: 'judge', q: '当实矩阵 A 列满秩时，其 QR 分解中的 R 是可逆上三角矩阵。', answer: '对', explain: '列满秩时 R 的对角元非零，R 可逆。' },
    { id: 'j_rel_20', type: 'judge', q: '若 A 可对角化，则 A^2 也可对角化。', answer: '对', explain: 'A=PΛP^{-1} ⇒ A^2=PΛ^2P^{-1}。' },
    { id: 'j_rel_21', type: 'judge', q: '若 A 为正交矩阵，则 A 与 A^{-1} 相似。', answer: '对', explain: '正交矩阵 A^{-1}=A^T，且 A 与 A^T 相似。' },
    { id: 'j_rel_22', type: 'judge', q: '若两个实方阵有相同的特征值，则它们必相似。', answer: '错', explain: '例如 ((1, 1), (0, 1)) 和 E 特征值相同，但一个不可对角化一个可，故不相似。' },

    /* ==========================================================
     * 九、判断题：二次型与正定
     * ========================================================== */
    { id: 'j_qua_01', type: 'judge', q: '实二次型的规范形是唯一的。', answer: '对', explain: '规范形由正惯性指数 p 和秩 r 唯一决定。' },
    { id: 'j_qua_02', type: 'judge', q: '实二次型的标准形是唯一的。', answer: '错', explain: '标准形不唯一，可通过不同可逆线性变换得到不同系数；规范形唯一。' },
    { id: 'j_qua_03', type: 'judge', q: '若两个 n 阶实对称矩阵有相同的正、负惯性指数，则它们合同。', answer: '对', explain: '实对称矩阵合同的充要条件。' },
    { id: 'j_qua_04', type: 'judge', q: '若 n 阶实对称矩阵 A 正定，则 A 的所有主子式都大于 0。', answer: '对', explain: '正定要求所有主子式全正（顺序主子式只是其中一部分）。' },
    { id: 'j_qua_05', type: 'judge', q: '若 n 阶实对称矩阵 A 的各阶顺序主子式全非负，则 A 半正定。', answer: '错', explain: '半正定需要所有主子式非负，仅顺序主子式非负不够；反例 diag(0,−1)。' },
    { id: 'j_qua_06', type: 'judge', q: '若 n 阶实对称矩阵 A 正定，则 A 的主对角元必全大于 0。', answer: '对', explain: '取 x=e_i，a_ii=e_i^T A e_i>0。' },
    { id: 'j_qua_07', type: 'judge', q: '若 n 阶实对称矩阵 A 的主对角元全大于 0，则 A 必正定。', answer: '错', explain: '反例 ((1, 2), (2, 1)) 主对角元 1,1>0，但特征值为 3,−1。' },
    { id: 'j_qua_08', type: 'judge', q: '实对称矩阵 A 负定的充要条件是奇数阶顺序主子式全小于 0，偶数阶顺序主子式全大于 0。', answer: '对', explain: '负定的顺序主子式判别法。' },
    { id: 'j_qua_09', type: 'judge', q: '实对称矩阵 A 半正定当且仅当 A 的所有主子式均非负。', answer: '对', explain: '这是半正定的主子式判别法。' },
    { id: 'j_qua_10', type: 'judge', q: '实对称矩阵 A 正定当且仅当其各阶顺序主子式全大于 0。', answer: '对', explain: '正定的顺序主子式判别法（Sylvester 准则）。' },
    { id: 'j_qua_11', type: 'judge', q: '二次型 f(x)=x^T A x 的矩阵 A 总是对称矩阵。', answer: '对', explain: '二次型矩阵取 (A+A^T)/2 后为标准对称矩阵。' },
    { id: 'j_qua_12', type: 'judge', q: '若实对称矩阵 A 半正定，则存在实矩阵 C 使 A=C^T C。', answer: '对', explain: '半正定 ⇔ 可分解为 C^T C。' },
    { id: 'j_qua_13', type: 'judge', q: '若 A 正定，则 A 与单位矩阵 E 合同。', answer: '对', explain: '正定 ⇔ 正惯性指数 n ⇔ 与 E 合同。' },
    { id: 'j_qua_14', type: 'judge', q: '二次型的秩等于其矩阵的秩。', answer: '对', explain: '二次型矩阵的秩即二次型的秩。' },
    { id: 'j_qua_15', type: 'judge', q: '若实二次型的负惯性指数为 0，则该二次型半正定。', answer: '对', explain: '负惯性指数为 0 ⇔ 所有特征值 ≥0 ⇔ 半正定。' },
    { id: 'j_qua_16', type: 'judge', q: '正定矩阵的任意对角元全大于 0，因此可逆。', answer: '对', explain: '特征值全正 ⇒ 行列式 >0 ⇒ 可逆。' },

    /* ==========================================================
     * 十、判断题：线性变换与内积空间
     * ========================================================== */
    { id: 'j_spa_01', type: 'judge', q: '线性变换 T 的核 ker(T) 是定义域的子空间，像 Im(T) 是值域的子空间。', answer: '对', explain: '核与像都是子空间。' },
    { id: 'j_spa_02', type: 'judge', q: '线性变换 T 是单射当且仅当 ker(T)={0}。', answer: '对', explain: '线性变换单射的基本判据。' },
    { id: 'j_spa_03', type: 'judge', q: '有限维线性空间 V 上的线性变换 T，若 ker(T)={0}，则 T 必为满射。', answer: '对', explain: '有限维时单射 ⇔ 满射 ⇔ 双射。' },
    { id: 'j_spa_04', type: 'judge', q: '若 T 是线性变换，则 T(0)=0。', answer: '对', explain: 'T(0)=T(0·α)=0·T(α)=0。' },
    { id: 'j_spa_05', type: 'judge', q: '映射 T(x)=x+α（α 为非零固定向量）是线性变换。', answer: '错', explain: 'T(0)=α≠0，不满足线性变换把零向量映为零向量。' },
    { id: 'j_spa_06', type: 'judge', q: '线性变换在不同基下的矩阵是相似的。', answer: '对', explain: '同一线性变换在不同基下的矩阵通过过渡矩阵相似。' },
    { id: 'j_spa_07', type: 'judge', q: '有限维线性空间 V 上的线性变换 T 满足 dim Im(T)=dim V−dim ker(T)。', answer: '对', explain: '秩-零化度定理。' },
    { id: 'j_spa_08', type: 'judge', q: '实内积空间上的正交变换必是线性变换。', answer: '对', explain: '保持内积的满射在实内积空间上一定是线性的。' },
    { id: 'j_spa_09', type: 'judge', q: '若 A 为正交矩阵，则 A 保持向量的内积和长度不变。', answer: '对', explain: '(Ax)^T(Ay)=x^T y，故保内积、保长度。' },
    { id: 'j_spa_10', type: 'judge', q: '正交矩阵的列向量组是标准正交组。', answer: '对', explain: '正交矩阵列向量两两正交且长度为 1。' },
    { id: 'j_spa_11', type: 'judge', q: '内积空间中，正交变换保持向量的夹角不变。', answer: '对', explain: '正交变换保持内积，因而保持长度与夹角。' },
    { id: 'j_spa_12', type: 'judge', q: '实矩阵 A 的秩等于其非零奇异值的个数。', answer: '对', explain: '奇异值分解中非零奇异值个数等于 rank(A)。' },
    { id: 'j_spa_13', type: 'judge', q: '对任意实矩阵 A，A^T A 与 A A^T 的非零特征值相同（含重数）。', answer: '对', explain: '这是 A^T A 与 A A^T 的基本性质。' },
    { id: 'j_spa_14', type: 'judge', q: '正交向量组（非零向量）必线性无关。', answer: '对', explain: '两两正交的非零向量组线性无关。' },
    { id: 'j_spa_15', type: 'judge', q: '施密特正交化不改变向量组张成的子空间。', answer: '对', explain: '施密特正交化是等价变换，保持张成子空间不变。' },
    { id: 'j_spa_16', type: 'judge', q: '在实内积空间中，向量 α 与自身正交当且仅当 α=0。', answer: '对', explain: '正定性：α·α=||α||^2≥0，等于 0 当且仅当 α=0。' },
    { id: 'j_spa_17', type: 'judge', q: '若 A 为 n 阶实对称矩阵，则 A 的不同特征值对应的特征子空间正交。', answer: '对', explain: '实对称矩阵不同特征值的特征向量正交。' },
    { id: 'j_spa_19', type: 'judge', q: '正交矩阵的奇异值全为 1。', answer: '对', explain: 'Q^T Q=E，Q 的奇异值全为 1。' },
    { id: 'j_spa_20', type: 'judge', q: '任何 n 维实内积空间都存在标准正交基。', answer: '对', explain: '由施密特正交化可从任意基构造标准正交基。' },

    /* ==========================================================
     * 十一、结论判断题（含坑 / 二级结论）
     * ========================================================== */
    {
      id: 'j_concl_01', type: 'judge',
      q: '设 B 为实对称矩阵，则 E−B^2 正定当且仅当 B 的所有特征值 λ 满足 |λ|<1。',
      answer: '对',
      explain: 'E−B^2 的特征值为 1−λ_i^2；E−B^2 实对称，正定 ⇔ 1−λ_i^2>0 ⇔ |λ_i|<1。'
    },
    {
      id: 'j_concl_02', type: 'judge',
      q: '设 B 为实对称矩阵，则 E−B^2 正定当且仅当 B 的所有特征值 λ 都小于 1。',
      answer: '错',
      explain: '少了绝对值。λ<1 时若 λ=−2，则 1−λ^2=1−4=−3<0，E−B^2 不正定。'
    },
    {
      id: 'j_concl_03', type: 'judge',
      q: '设 B 为实对称矩阵，则 E+B^2 正定当且仅当 B 可逆。',
      answer: '错',
      explain: 'E+B^2 的特征值为 1+λ_i^2>0，对任意实对称 B 都正定，与 B 是否可逆无关。'
    },
    {
      id: 'j_concl_04', type: 'judge',
      q: '设 A 为实对称矩阵，则 A^2+A+E 一定正定。',
      answer: '对',
      explain: '特征值为 λ_i^2+λ_i+1=(λ_i+1/2)^2+3/4>0，且矩阵实对称。'
    },
    {
      id: 'j_concl_05', type: 'judge',
      q: '设 A 为实对称矩阵，则 A 正定当且仅当 A^2+A+E 正定。',
      answer: '错',
      explain: 'A^2+A+E 对任意实对称 A 都正定，不能反推出 A 正定；例如 A=−E 时它也正定。'
    },
    {
      id: 'j_concl_06', type: 'judge',
      q: '设 A 为实对称矩阵，则 A 正定当且仅当 A^2 正定。',
      answer: '对',
      explain: 'A^2 的特征值为 λ_i^2；A 正定 ⇔ λ_i>0，此时 λ_i^2>0，反之亦然（实对称）。'
    },
    {
      id: 'j_concl_07', type: 'judge',
      q: '设 A 为 n 阶实对称正定矩阵（n≥2），则其伴随矩阵 A* 也正定。',
      answer: '对',
      explain: 'A* 的特征值为 |A|/λ_i>0，且 A* 实对称，故正定。'
    },
    {
      id: 'j_concl_08', type: 'judge',
      q: '设 A 为实对称矩阵且 A^2=E，则必有 A=E 或 A=−E。',
      answer: '错',
      explain: 'A^2=E 只说明特征值为 ±1；如 diag(1,−1) 实对称且平方为 E，但既不等于 E 也不等于 −E。'
    },
    {
      id: 'j_concl_09', type: 'judge',
      q: '设 A 为 n 阶实对称矩阵且 A^3=A，则 A 可对角化且特征值只能是 0、1、−1。',
      answer: '对',
      explain: 'A^3=A 给出最小多项式整除 x(x−1)(x+1)，无重根，实对称矩阵必可对角化。'
    },
    {
      id: 'j_concl_10', type: 'judge',
      q: '设 A 为 n 阶方阵且 A^3=A，则 A 的特征值只能是 0 或 1。',
      answer: '错',
      explain: '漏了 −1：λ^3=λ ⇒ λ(λ−1)(λ+1)=0，特征值可为 0、1、−1。'
    },
    {
      id: 'j_concl_11', type: 'judge',
      q: '设 A 为实对称矩阵，则 A 可逆当且仅当 0 不是 A 的特征值。',
      answer: '对',
      explain: '|A| 等于特征值之积；A 可逆 ⇔ |A|≠0 ⇔ 无零特征值。'
    },
    {
      id: 'j_concl_12', type: 'judge',
      q: '设 A 为实对称矩阵，则 A 正定当且仅当 |A|>0。',
      answer: '错',
      explain: '负定矩阵（如 diag(−1,−2)）也有 |A|>0，但不正定。正定需要全部特征值 >0。'
    },
    {
      id: 'j_concl_13', type: 'judge',
      q: '设 A 为实对称矩阵，若存在实矩阵 C 使 A=C^T C，则 A 正定。',
      answer: '错',
      explain: 'C 不可逆时 A 只是半正定；例如 C=0，则 A=0，不正定。'
    },
    {
      id: 'j_concl_14', type: 'judge',
      q: '设 A 为实对称矩阵，则 A 半正定当且仅当存在实矩阵 C 使 A=C^T C。',
      answer: '对',
      explain: '半正定 ⇔ 可分解为 C^T C（C 可为奇异实矩阵）。'
    },
    {
      id: 'j_concl_15', type: 'judge',
      q: '设 A B 均为 n 阶正定矩阵，则 A+B 正定。',
      answer: '对',
      explain: '对任意 x≠0，x^T(A+B)x=x^T A x+x^T B x>0，且 A+B 实对称。'
    },
    {
      id: 'j_concl_16', type: 'judge',
      q: '设 A B 均为 n 阶正定矩阵，则 AB 正定。',
      answer: '错',
      explain: 'AB 不一定对称，因此不一定正定。例如 A=((2,1),(1,2))、B=((1,0),(0,2)) 都正定，但 AB=((2,2),(1,4)) 不对称。'
    },
    {
      id: 'j_concl_17', type: 'judge',
      q: '设 A 为正定矩阵，B 为实对称矩阵，则 AB 的特征值全为实数。',
      answer: '对',
      explain: 'A 正定存在正定平方根 A^{1/2}，AB 与 A^{1/2}BA^{1/2} 相似，后者实对称，故 AB 特征值全实。'
    },
    {
      id: 'j_concl_18', type: 'judge',
      q: '设 A 为实对称矩阵，若 tr(A)>0 且 |A|>0，则 A 正定。',
      answer: '错',
      explain: '反例 diag(5,−2,−2)：tr(A)=1>0，|A|=20>0，但有两个负特征值，A 不正定。'
    },
    {
      id: 'j_concl_19', type: 'judge',
      q: '设 A 为 n 阶实方阵，若 A 的特征值全为正数，则 A 正定。',
      answer: '错',
      explain: '正定要求 A 实对称；非对称矩阵特征值全正也不能保证二次型恒正。例如 ((1,100),(0,2)) 特征值 1,2 全正，但二次型不定。'
    },
    {
      id: 'j_concl_20', type: 'judge',
      q: '设 A 为 m×n 实矩阵，若 A^T A 正定，则 A 列满秩。',
      answer: '对',
      explain: 'A^T A 正定 ⇔ A 的列向量组线性无关 ⇔ A 列满秩。'
    },
    {
      id: 'j_concl_21', type: 'judge',
      q: '设 A 为实矩阵，若 A^T A 正定，则 A 是正定矩阵。',
      answer: '错',
      explain: 'A 可能不是方阵，或不是对称矩阵；正定矩阵首先要求是同阶实对称矩阵。'
    },
    {
      id: 'j_concl_22', type: 'judge',
      q: '设 B 为实对称矩阵，则 E−B^2 半正定当且仅当 B 的所有特征值 λ 满足 |λ|≤1。',
      answer: '对',
      explain: 'E−B^2 的特征值为 1−λ_i^2≥0 ⇔ |λ_i|≤1。'
    },
    {
      id: 'j_concl_23', type: 'judge',
      q: '设 B 为实对称矩阵，则 E+B^2 正定当且仅当 B 的所有特征值 |λ|<1。',
      answer: '错',
      explain: 'E+B^2 的特征值为 1+λ_i^2>0，对任意实对称 B 都正定，与 |λ|<1 无关。'
    },
    {
      id: 'j_concl_24', type: 'judge',
      q: '设 A 为实对称矩阵，则 A 半正定且 A 可逆当且仅当 A 正定。',
      answer: '对',
      explain: '半正定特征值 ≥0，可逆说明没有零特征值，故全部特征值 >0，即正定。'
    },
    {
      id: 'j_concl_25', type: 'judge',
      q: '设 A 为实对称正定矩阵，则 A 与单位矩阵 E 相似。',
      answer: '错',
      explain: '正定矩阵与 E 合同，但不一定相似；与 E 相似的矩阵只能是 E 本身。'
    },
    {
      id: 'j_concl_26', type: 'judge',
      q: '设 A 为实对称正定矩阵，则 A 与单位矩阵 E 合同。',
      answer: '对',
      explain: '实对称正定 ⇔ 正惯性指数为 n ⇔ 与 E 合同。'
    },
    {
      id: 'j_concl_27', type: 'judge',
      q: '设 A 为实对称矩阵，则 A 负定当且仅当 −A 正定。',
      answer: '对',
      explain: '−A 的特征值为 −λ_i，所以 A 特征值全负 ⇔ −A 特征值全正。'
    },
    {
      id: 'j_concl_28', type: 'judge',
      q: '设 A 为实对称矩阵，若 A 的所有顺序主子式都大于 0，则 A 正定。',
      answer: '对',
      explain: '这是 Sylvester 准则（实对称矩阵正定的顺序主子式判别法）。'
    },
    {
      id: 'j_concl_29', type: 'judge',
      q: '设 A 为实对称矩阵，若 A 的所有顺序主子式都大于等于 0，则 A 半正定。',
      answer: '错',
      explain: '半正定需要所有主子式非负；仅顺序主子式非负不够。反例 diag(0,−1) 的顺序主子式为 0,0，但 A 不半正定。'
    },
    {
      id: 'j_concl_30', type: 'judge',
      q: '设 A 为实对称矩阵，则 A 正定当且仅当 A 的所有特征值都大于 0 且 A 的所有顺序主子式都大于 0。',
      answer: '对',
      explain: '两个条件各自都等价于正定，合取仍是充要条件。'
    },
    {
      id: 'j_concl_31', type: 'judge',
      q: '设 A 为实对称正定矩阵，则 A^{-1} 正定且 A^2 正定。',
      answer: '对',
      explain: 'A^{-1} 的特征值为 1/λ_i>0，A^2 的特征值为 λ_i^2>0，且二者均实对称。'
    },
    {
      id: 'j_concl_32', type: 'judge',
      q: '设 A B 为实对称矩阵，则 AB 为实对称矩阵当且仅当 AB=BA。',
      answer: '对',
      explain: '(AB)^T=B^T A^T=BA；所以 AB 对称 ⇔ BA=AB。'
    },
    {
      id: 'j_concl_33', type: 'judge',
      q: '设 A B 为实对称矩阵且 AB=BA，则 AB 可正交相似对角化。',
      answer: '对',
      explain: '由 AB=BA 且 A B 实对称得 AB 也实对称，实对称矩阵必可正交相似对角化。'
    },
    {
      id: 'j_concl_34', type: 'judge',
      q: '设 A 为实对称矩阵，则 A 正定当且仅当其正惯性指数 p=n。',
      answer: '对',
      explain: '正惯性指数等于正特征值个数；p=n ⇔ 全部特征值 >0 ⇔ 正定。'
    },
    {
      id: 'j_concl_35', type: 'judge',
      q: '设 B 为实对称矩阵，则 E−B^2 正定当且仅当 B 的所有特征值满足 λ^2<1。',
      answer: '对',
      explain: 'λ^2<1 与 |λ|<1 等价；E−B^2 的特征值为 1−λ_i^2，全正即 λ_i^2<1。'
    },

    /* ==========================================================
     * 十二、固定选择题
     * ========================================================== */
    {
      id: 'c_astar_rank', type: 'choice',
      q: '设 A 为 n 阶方阵（n≥3），r(A)=n−1，则其伴随矩阵 A* 的秩为（　）。',
      options: [
        { label: 'n', why: '只有 r(A)=n 时才有 r(A*)=n。' },
        { label: 'n−1', why: '伴随矩阵的秩只可能为 n、1、0，不会等于 n−1（n≥3）。' },
        { label: '1', why: '' },
        { label: '0', why: '只有 r(A)<n−1 时才有 r(A*)=0。' }
      ],
      answer: 2,
      explain: 'r(A)=n 时 r(A*)=n；r(A)=n−1 时 r(A*)=1；r(A)<n−1 时 r(A*)=0。'
    },
    {
      id: 'c_orth_det', type: 'choice',
      q: '若 A 为 3 阶正交矩阵，则 |A| 等于（　）。',
      options: [
        { label: '1', why: '旋转型正交矩阵行列式为 1，但反射型为 −1。' },
        { label: '−1', why: '反射型正交矩阵行列式为 −1，但旋转型为 1。' },
        { label: '±1', why: '' },
        { label: '0', why: '正交矩阵可逆，行列式不为 0。' }
      ],
      answer: 2,
      explain: '由 A^T A=E 得 |A|^2=1，故 |A|=±1。'
    },
    {
      id: 'c_colfull_ata', type: 'choice',
      q: '设 A 为 m×n 实矩阵，若 A 列满秩，则 A^T A 是（　）。',
      options: [
        { label: '可逆矩阵', why: '它确实可逆，但更准确且完整的结论是正定矩阵。' },
        { label: '正定矩阵', why: '' },
        { label: '半正定但不可逆', why: '列满秩时 A^T A 可逆，不是不可逆。' },
        { label: '零矩阵', why: '列满秩矩阵不可能是零矩阵。' }
      ],
      answer: 1,
      explain: 'A 列满秩 ⇔ A^T A 正定，正定矩阵必可逆且对称。'
    },
    {
      id: 'c_sim_invar', type: 'choice',
      q: '下列哪个量不是 n 阶矩阵相似的相似不变量？（　）',
      options: [
        { label: '迹', why: '迹是相似不变量。' },
        { label: '行列式', why: '行列式是相似不变量。' },
        { label: '特征值', why: '特征值是相似不变量。' },
        { label: '各阶顺序主子式', why: '' }
      ],
      answer: 3,
      explain: '相似不变量包括特征多项式、特征值、迹、行列式、秩等；顺序主子式不是相似不变量。'
    },
    {
      id: 'c_cong_cond', type: 'choice',
      q: '实对称矩阵 A 与 B 合同的充要条件是（　）。',
      options: [
        { label: '秩相同', why: '秩相同只是必要条件，不足以保证合同。' },
        { label: '特征值相同', why: '特征值相同对应正交相似，比合同更强。' },
        { label: '正、负惯性指数相同', why: '' },
        { label: '行列式相同', why: '行列式相同不保证惯性指数相同。' }
      ],
      answer: 2,
      explain: '实对称矩阵合同 ⇔ 正负惯性指数相同；特征值相同对应正交相似。'
    },
    {
      id: 'c_idem', type: 'choice',
      q: '若 n 阶方阵 A 满足 A^2=A，则下列正确的是（　）。',
      options: [
        { label: 'A 必为零矩阵', why: 'A^2=A 不能推出 A=0，如单位矩阵。' },
        { label: 'A 必为单位矩阵', why: 'A^2=A 不能推出 A=E，如零矩阵。' },
        { label: 'A 可对角化且特征值只能是 0 或 1', why: '' },
        { label: 'A 不可对角化', why: '幂等矩阵最小多项式无重根，必可对角化。' }
      ],
      answer: 2,
      explain: '幂等矩阵最小多项式整除 x^2−x，无重根，可对角化，特征值只能是 0 或 1。'
    },
    {
      id: 'c_fA_eig', type: 'choice',
      q: '设 A 为 n 阶方阵，f(A)=0，λ 是 A 的任一特征值，则（　）。',
      options: [
        { label: 'f(λ)=0', why: '' },
        { label: 'λ=0', why: 'f(A)=0 不能推出特征值为 0。' },
        { label: 'A=0', why: 'f(A)=0 不能推出 A 为零矩阵。' },
        { label: 'f(λ)≠0', why: '正好相反，任意特征值都满足 f(λ)=0。' }
      ],
      answer: 0,
      explain: '设 Ax=λx（x≠0），则 f(A)x=f(λ)x=0 ⇒ f(λ)=0。'
    },
    {
      id: 'c_2A_det', type: 'choice',
      q: '设 3 阶矩阵 A 的特征值为 1, 2, 3，则 |2A| =（　）。',
      options: [
        { label: '48', why: '' },
        { label: '24', why: '误把 |2A| 当成 4|A| 或算错 2 的幂。' },
        { label: '12', why: '这是 2|A|（|A|=6），数乘矩阵行列式要乘 2^3。' },
        { label: '6', why: '这是 |A|，忽略了数乘 2。' }
      ],
      answer: 0,
      explain: '|2A| = 2^3 |A| = 8×(1×2×3) = 48。'
    },
    {
      id: 'c_Astar_det', type: 'choice',
      q: '设 3 阶矩阵 A，|A|=2，则 |A*| =（　）。',
      options: [
        { label: '4', why: '' },
        { label: '2', why: '这是 |A|，不是 |A*|。' },
        { label: '1', why: '公式是 |A|^{n−1}，不是 1。' },
        { label: '8', why: '指数应为 n−1=2，不是 n=3。' }
      ],
      answer: 0,
      explain: '|A*| = |A|^{n−1} = 2^{3−1} = 4。'
    },
    {
      id: 'c_nullity', type: 'choice',
      q: '设 A 为 4 阶方阵，r(A)=2，则 Ax=0 的基础解系含（　）个向量。',
      options: [
        { label: '0', why: '基础解系含 n−r(A) 个向量，不是 0。' },
        { label: '1', why: 'n−r(A)=4−2=2，不是 1。' },
        { label: '2', why: '' },
        { label: '4', why: '这是未知数个数，不是基础解系向量个数。' }
      ],
      answer: 2,
      explain: '基础解系向量个数 = n−r(A) = 4−2 = 2。'
    },
    {
      id: 'c_vec_rank', type: 'choice',
      q: '设向量组 α1=(1,2,3), α2=(2,4,6), α3=(1,0,1)，则 r(α1,α2,α3) =（　）。',
      options: [
        { label: '2', why: '' },
        { label: '1', why: 'α1 与 α3 不成比例，秩不是 1。' },
        { label: '3', why: 'α2=2α1，三者线性相关，秩不是 3。' },
        { label: '0', why: '非零向量组秩至少为 1。' }
      ],
      answer: 0,
      explain: 'α2=2α1，α1 与 α3 不成比例，故极大无关组含 2 个向量，秩为 2。'
    },
    {
      id: 'c_A2zero_rank', type: 'choice',
      q: '设 A 为 3 阶方阵，且 A^2=0，则 r(A) 的最大值为（　）。',
      options: [
        { label: '1', why: '' },
        { label: '2', why: 'Im(A)⊆Ker(A)，由 2r(A)≤3 得 r(A)≤1。' },
        { label: '3', why: 'A^2=0 时 A 不可能满秩。' },
        { label: '0', why: 'A 可以非零，秩不一定为 0。' }
      ],
      answer: 0,
      explain: 'A^2=0 ⇒ Im(A)⊆Ker(A)，故 r(A)≤1，最大为 1。'
    },
    {
      id: 'c_pd_inertia', type: 'choice',
      q: '设 A 为 3 阶实对称矩阵，特征值为 2, −1, −1，则 A 的正惯性指数为（　）。',
      options: [
        { label: '3', why: '并非三个特征值都正。' },
        { label: '2', why: '有两个负特征值，不是两个正特征值。' },
        { label: '1', why: '' },
        { label: '0', why: '有一个正特征值 2，故正惯性指数不是 0。' }
      ],
      answer: 2,
      explain: '正惯性指数等于正特征值个数，只有 2 是正数，故 p=1。'
    },
    {
      id: 'c_quad_pd', type: 'choice',
      q: '实二次型 f(x)=x^T A x 正定的充要条件是（　）。',
      options: [
        { label: 'A 的特征值全大于 0', why: '' },
        { label: 'A 的特征值全大于等于 0', why: '全大于等于 0 是半正定条件，不是正定。' },
        { label: 'A 的行列式大于 0', why: '行列式大于 0 不足以保证正定（如 ((0, 1), (1, 0)) 行列式为 −1，非正定）。' },
        { label: 'A 的主对角元全大于 0', why: '主对角元全正不能保证正定（反例 ((1, 2), (2, 1))）。' }
      ],
      answer: 0,
      explain: '实对称矩阵 A 正定 ⇔ 全部特征值 > 0。'
    },
    {
      id: 'c_orth_prop', type: 'choice',
      q: '若 A 为正交矩阵，则下列错误的是（　）。',
      options: [
        { label: 'A 保持向量长度不变', why: '正交矩阵保长度。' },
        { label: 'A 保持向量内积不变', why: '正交矩阵保内积。' },
        { label: 'A 的列向量组为标准正交组', why: '正交矩阵列向量两两正交且长度 1。' },
        { label: 'A 的特征值全为实数', why: '' }
      ],
      answer: 3,
      explain: '正交矩阵的特征值可能是复数（如旋转矩阵），不一定全实。'
    },
    {
      id: 'c_rank_nullity_T', type: 'choice',
      q: '设 T 是 5 维线性空间 V 上的线性变换，dim ker(T)=2，则 dim Im(T) =（　）。',
      options: [
        { label: '2', why: '这是核的维数，不是像的维数。' },
        { label: '3', why: '' },
        { label: '5', why: '这是定义域维数。' },
        { label: '7', why: '秩-零化度定理是 dim Im=dim V−dim ker，不是相加。' }
      ],
      answer: 1,
      explain: 'dim Im(T) = dim V − dim ker(T) = 5 − 2 = 3。'
    },
    {
      id: 'c_orth_eig', type: 'choice',
      q: '实对称矩阵属于不同特征值的特征向量（　）。',
      options: [
        { label: '必正交', why: '' },
        { label: '必线性相关', why: '不同特征值的特征向量线性无关，不是相关。' },
        { label: '必相等', why: '显然不一定相等。' },
        { label: '无法判断', why: '实对称矩阵有确定的正交性质。' }
      ],
      answer: 0,
      explain: '实对称矩阵属于不同特征值的特征向量必正交。'
    },
    {
      id: 'c_tri_det', type: 'choice',
      q: '行列式 |((2, 3, 1), (0, -1, 4), (0, 0, 5))| =（　）。',
      options: [
        { label: '-10', why: '' },
        { label: '10', why: '符号错了，2×(−1)×5=−10。' },
        { label: '0', why: '对角线乘积不为 0。' },
        { label: '6', why: '误算成其他乘积。' }
      ],
      answer: 0,
      explain: '上三角行列式等于主对角元乘积：2×(−1)×5=−10。'
    },
    {
      id: 'c_pd_2x2', type: 'choice',
      q: '实对称矩阵 A=((2, 1), (1, 2)) 是（　）。',
      options: [
        { label: '正定矩阵', why: '' },
        { label: '半正定但非正定', why: '特征值为 3,1，全正，不是半正定。' },
        { label: '不定矩阵', why: '特征值 3,1 全正，不是不定。' },
        { label: '负定矩阵', why: '特征值全正，不是负定。' }
      ],
      answer: 0,
      explain: '顺序主子式 2>0，|A|=3>0，故正定；特征值 3,1 均正。'
    },
    {
      id: 'c_pd_cong_E', type: 'choice',
      q: 'n 阶实对称矩阵 A 正定的充要条件是（　）。',
      options: [
        { label: 'A 与单位矩阵 E 合同', why: '' },
        { label: 'A 与单位矩阵 E 相似', why: '相似于 E 只有 A=E，条件太强。' },
        { label: 'r(A)=n', why: '满秩只保证可逆，不一定正定。' },
        { label: 'A 的主对角元全正', why: '主对角元全正不能保证正定。' }
      ],
      answer: 0,
      explain: '实对称正定 ⇔ 正惯性指数 n ⇔ 与 E 合同。'
    },
    {
      id: 'c_trace_det', type: 'choice',
      q: '设 3 阶矩阵 A 的特征值为 1,−2,3，则 tr(A) 与 |A| 分别为（　）。',
      options: [
        { label: '2 和 −6', why: '' },
        { label: '6 和 2', why: '把行列式和迹弄反了。' },
        { label: '2 和 6', why: '行列式应为 1×(−2)×3=−6。' },
        { label: '−6 和 2', why: '迹和行列式的值颠倒了。' }
      ],
      answer: 0,
      explain: 'tr(A)=1+(−2)+3=2，|A|=1×(−2)×3=−6。'
    },
    {
      id: 'c_inv_AB', type: 'choice',
      q: '若 A B 均为 n 阶可逆矩阵，则 (AB)^{-1} =（　）。',
      options: [
        { label: 'B^{-1}A^{-1}', why: '' },
        { label: 'A^{-1}B^{-1}', why: '矩阵乘法不可交换，顺序反了。' },
        { label: 'AB', why: '(AB)(AB) 不一定为 E。' },
        { label: 'A^{-1}+B^{-1}', why: '逆矩阵没有这种加法分配律。' }
      ],
      answer: 0,
      explain: '(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=E，故 (AB)^{-1}=B^{-1}A^{-1}。'
    },
    {
      id: 'c_sim_trace', type: 'choice',
      q: '若 A 与 B 相似，则下列不一定成立的是（　）。',
      options: [
        { label: 'tr(A)=tr(B)', why: '相似矩阵迹相同。' },
        { label: '|A|=|B|', why: '相似矩阵行列式相同。' },
        { label: 'r(A)=r(B)', why: '相似矩阵秩相同。' },
        { label: 'A 与 B 有相同的特征向量', why: '' }
      ],
      answer: 3,
      explain: '相似矩阵有相同特征值，但特征向量一般不同。'
    },
    {
      id: 'c_psd_cond', type: 'choice',
      q: '实对称矩阵 A 半正定的充要条件是（　）。',
      options: [
        { label: 'A 的特征值全 ≥ 0', why: '' },
        { label: 'A 的各阶顺序主子式全 ≥ 0', why: '仅顺序主子式非负不足以保证半正定。' },
        { label: 'A 可逆', why: '半正定不一定可逆。' },
        { label: 'A 的主对角元全 ≥ 0', why: '主对角元非负不能保证半正定。' }
      ],
      answer: 0,
      explain: '实对称半正定 ⇔ 全部特征值 ≥ 0 ⇔ 所有主子式均 ≥ 0。'
    },
    {
      id: 'c_orth_transform', type: 'choice',
      q: 'n 维实内积空间上的正交变换保持（　）。',
      options: [
        { label: '内积和长度', why: '' },
        { label: '仅长度，不保内积', why: '正交变换也保内积。' },
        { label: '仅内积，不保长度', why: '取 y=x 即得保长度。' },
        { label: '向量之间的线性组合系数', why: '无关结论。' }
      ],
      answer: 0,
      explain: '正交变换满足 (Tx)^T(Ty)=x^T y，保内积、保长度、保夹角。'
    },
    {
      id: 'c_diag_cond', type: 'choice',
      q: 'n 阶方阵 A 可相似对角化的充要条件是（　）。',
      options: [
        { label: 'A 有 n 个线性无关的特征向量', why: '' },
        { label: 'A 有 n 个不同的特征值', why: '有 n 个不同特征值是充分条件，不是必要条件。' },
        { label: 'A 是实对称矩阵', why: '实对称是充分条件，不是必要条件。' },
        { label: 'A 可逆', why: '可逆与可对角化无必然推出关系。' }
      ],
      answer: 0,
      explain: '可对角化 ⇔ 有 n 个线性无关特征向量 ⇔ 每个特征值几何重数=代数重数。'
    },
    {
      id: 'c_basis_dim', type: 'choice',
      q: '设线性空间 V 的维数为 n，则 V 中任意 n+1 个向量（　）。',
      options: [
        { label: '必线性相关', why: '' },
        { label: '必线性无关', why: 'n+1 个向量不可能线性无关。' },
        { label: '可能线性无关', why: '维数限制决定必相关。' },
        { label: '必构成一组基', why: '基恰好 n 个向量，n+1 个向量相关不能构成基。' }
      ],
      answer: 0,
      explain: 'n 维空间中任意 n+1 个向量必线性相关。'
    },
    {
      id: 'c_orth_col', type: 'choice',
      q: '若 3 阶实矩阵 A 的列向量组是标准正交组，则 A 必为（　）。',
      options: [
        { label: '正交矩阵', why: '' },
        { label: '对称矩阵', why: '标准正交列不一定对称。' },
        { label: '正定矩阵', why: '正交矩阵不一定是正定的。' },
        { label: '零矩阵', why: '列向量是标准正交组，不可能是零矩阵。' }
      ],
      answer: 0,
      explain: '列向量组标准正交即 A^T A=E，故 A 为正交矩阵。'
    },
    {
      id: 'c_rank_AB', type: 'choice',
      q: '设 A 为 m×n 矩阵，B 为 n×p 矩阵，则 r(AB) 满足（　）。',
      options: [
        { label: 'r(AB) ≤ min(r(A), r(B))', why: '' },
        { label: 'r(AB) = r(A)r(B)', why: '秩的乘积没有这个公式。' },
        { label: 'r(AB) ≥ max(r(A), r(B))', why: '秩不会凭空变大。' },
        { label: 'r(AB) = r(A)+r(B)', why: '没有这个一般公式。' }
      ],
      answer: 0,
      explain: '乘积矩阵的秩不超过各因子的秩：r(AB)≤min(r(A),r(B))。'
    },
    {
      id: 'c_orth_proj', type: 'choice',
      q: '若向量 α 与 β 正交，则 ||α+β||^2 =（　）。',
      options: [
        { label: '||α||^2 + ||β||^2', why: '' },
        { label: '||α||^2 − ||β||^2', why: '正交时交叉项为 0，不是相减。' },
        { label: '||α||^2 + ||β||^2 + 2||α||||β||', why: '这是 α 与 β 同向时的结果。' },
        { label: '2||α||||β||', why: '这是交叉项，不是模方。' }
      ],
      answer: 0,
      explain: '||α+β||^2=||α||^2+||β||^2+2α·β=||α||^2+||β||^2（因为 α·β=0）。'
    },
    {
      id: 'c_det_inv', type: 'choice',
      q: '设 3 阶方阵 A 可逆，|A|=3，则 |A^{-1}| =（　）。',
      options: [
        { label: '1/3', why: '' },
        { label: '3', why: '|A^{-1}| 是 |A| 的倒数，不是 |A|。' },
        { label: '9', why: '这是 |A|^2，不是 |A^{-1}|。' },
        { label: '−3', why: '逆矩阵行列式不是变号。' }
      ],
      answer: 0,
      explain: '|A^{-1}|=1/|A|=1/3。'
    },
    {
      id: 'c_ata_rank', type: 'choice',
      q: '对任意实矩阵 A，r(A^T A) 与 r(A) 的关系是（　）。',
      options: [
        { label: 'r(A^T A) = r(A)', why: '' },
        { label: 'r(A^T A) < r(A)', why: '实矩阵下二者相等。' },
        { label: 'r(A^T A) > r(A)', why: '乘积的秩不超过因子的秩。' },
        { label: '无法确定', why: '对实矩阵有确定结论相等。' }
      ],
      answer: 0,
      explain: '对任意实矩阵 A，N(A^T A)=N(A)，故 r(A^T A)=r(A)。'
    },
    {
      id: 'c_transition_sim', type: 'choice',
      q: '同一线性变换在不同基下的矩阵之间的关系是（　）。',
      options: [
        { label: '相似', why: '' },
        { label: '合同', why: '合同对应二次型，不一定是线性变换换基。' },
        { label: '等价', why: '等价条件太弱，相似才精确反映同一线性变换。' },
        { label: '相等', why: '换基后矩阵一般会改变。' }
      ],
      answer: 0,
      explain: '若 B=P^{-1}AP，则 A 与 B 相似，对应同一线性变换在不同基下的矩阵。'
    },
    {
      id: 'c_orth_comp_dim', type: 'choice',
      q: '设 W 是 n 维实内积空间的子空间，dim W=r，则其正交补 W^⊥ 的维数为（　）。',
      options: [
        { label: 'n−r', why: '' },
        { label: 'r', why: '除非 r=n/2，一般不等于 r。' },
        { label: 'n', why: '这是全空间维数。' },
        { label: 'n+r', why: '维数不可能超过 n。' }
      ],
      answer: 0,
      explain: 'dim W + dim W^⊥ = n，故 dim W^⊥ = n−r。'
    },
    {
      id: 'c_cayley_eig', type: 'choice',
      q: '设 3 阶矩阵 A 的特征值为 2,2,−1，则 |A^2−A| =（　）。',
      options: [
        { label: '8', why: '' },
        { label: '0', why: 'A^2−A 的特征值为 λ(λ−1)，不为 0。' },
        { label: '−8', why: '符号错了，每个 λ(λ−1) 都是正数。' },
        { label: '2', why: '只取了一个特征值代入，没乘全部三个。' }
      ],
      answer: 0,
      explain: 'A^2−A 的特征值为 λ_i(λ_i−1)：2→2，2→2，−1→2；行列式=2×2×2=8。'
    }
  ];

})();
