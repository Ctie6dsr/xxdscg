/* ============================================================
 * questions_param.js
 * 参数化题库：每次随机阶数/特征值/矩阵元素/秩/问法
 * 每条模板有唯一 id，同一局内同模板只出一次，但数字每次不同
 * ============================================================ */

(function () {
  'use strict';

  var rnd = window.LA_randInt || function (a, b) {
    if (b === undefined) { b = a; a = 0; }
    return Math.floor(Math.random() * (b - a + 1)) + a;
  };
  var mkOpts = window.LA_mkOpts || function (correct, distractors, maxCount) {
    maxCount = maxCount || 4;
    var cs = String(correct);
    var list = [{ label: cs, why: '' }];
    var seen = {}; seen[cs] = true;
    for (var i = 0; i < distractors.length && list.length < maxCount; i++) {
      var d = distractors[i];
      var label = (d && typeof d === 'object' && d.label !== undefined) ? String(d.label) : String(d);
      if (seen[label]) continue;
      seen[label] = true;
      list.push({ label: label, why: (d && typeof d === 'object' && d.why) ? String(d.why) : '' });
    }
    for (var k = list.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1));
      var t = list[k]; list[k] = list[j]; list[j] = t;
    }
    var ans = 0;
    for (var p = 0; p < list.length; p++) if (list[p].label === cs) { ans = p; break; }
    return { options: list, answer: ans };
  };

  window.PARAM_QUESTIONS = [

    /* 1. 实对称矩阵特征值类：随机阶数、随机特征值、随机问正/负惯性指数、秩、迹、行列式、p−q */
    {
      id: 'p_eigen_metrics', type: 'param',
      generator: function () {
        var n = rnd(3, 6);
        var vals = [], i;
        for (i = 0; i < n; i++) vals.push(rnd(-5, 6));
        var allZero = true;
        for (i = 0; i < n; i++) if (vals[i] !== 0) allZero = false;
        if (allZero) vals[0] = rnd(1, 5);

        var pos = 0, neg = 0, zero = 0, sum = 0, prod = 1;
        for (i = 0; i < n; i++) {
          var v = vals[i];
          if (v > 0) pos++; else if (v < 0) neg++; else zero++;
          sum += v; prod *= v;
        }
        var rank = pos + neg;
        var mode = rnd(0, 6);
        var q, correct, explain, ds = [];

        if (mode === 0) {
          q = '设 A 为 ' + n + ' 阶实对称矩阵，特征值为 ' + vals.join(', ') + '，则 A 的正惯性指数为（　）。';
          correct = pos;
          explain = '正惯性指数等于正特征值的个数：' + vals.join(', ') + ' 中正数有 ' + pos + ' 个，故 p=' + pos + '。';
          ds = [
            { label: neg, why: '这是负惯性指数（负特征值的个数），不是正惯性指数。' },
            { label: n, why: '这是矩阵的阶数，不是正惯性指数。' },
            { label: rank, why: '这是秩（正惯性指数与负惯性指数之和），不是正惯性指数。' },
            { label: pos + 1, why: '多算了 1 个正特征值。' },
            { label: Math.max(0, pos - 1), why: '少算了 1 个正特征值。' }
          ];
        } else if (mode === 1) {
          q = '设 A 为 ' + n + ' 阶实对称矩阵，特征值为 ' + vals.join(', ') + '，则 A 的负惯性指数为（　）。';
          correct = neg;
          explain = '负惯性指数等于负特征值的个数：' + vals.join(', ') + ' 中负数有 ' + neg + ' 个，故 q=' + neg + '。';
          ds = [
            { label: pos, why: '这是正惯性指数（正特征值的个数），不是负惯性指数。' },
            { label: n, why: '这是矩阵的阶数，不是负惯性指数。' },
            { label: rank, why: '这是秩，不是负惯性指数。' },
            { label: neg + 1, why: '多算了 1 个负特征值。' },
            { label: Math.max(0, neg - 1), why: '少算了 1 个负特征值。' }
          ];
        } else if (mode === 2) {
          q = '设 A 为 ' + n + ' 阶实对称矩阵，特征值为 ' + vals.join(', ') + '，则 A 的秩为（　）。';
          correct = rank;
          explain = '秩等于非零特征值的个数（正特征值数+负特征值数）：' + pos + '+' + neg + '=' + rank + '；零特征值不计入秩。';
          ds = [
            { label: n, why: '这是矩阵的阶数，不是秩（有零特征值时秩小于阶数）。' },
            { label: pos, why: '这只是正惯性指数，秩还要加负特征值个数。' },
            { label: neg, why: '这只是负惯性指数，秩还要加正特征值个数。' },
            { label: zero, why: '这是零特征值的个数，不是秩。' },
            { label: rank + 1, why: '比正确值多 1。' }
          ];
        } else if (mode === 3) {
          q = '设 A 为 ' + n + ' 阶实对称矩阵，特征值为 ' + vals.join(', ') + '，则 tr(A) =（　）。';
          correct = sum;
          explain = '迹等于全部特征值之和：' + vals.join(' + ') + ' = ' + sum + '。';
          ds = [
            { label: prod, why: '这是行列式（特征值之积），不是迹（特征值之和）。' },
            { label: pos - neg, why: '这是正负惯性指数之差，不是迹。' },
            { label: rank, why: '这是非零特征值个数，不是迹。' },
            { label: sum + 1, why: '比正确值多 1。' },
            { label: sum - 1, why: '比正确值少 1。' }
          ];
        } else if (mode === 4) {
          q = '设 A 为 ' + n + ' 阶实对称矩阵，特征值为 ' + vals.join(', ') + '，则 |A| =（　）。';
          correct = prod;
          explain = '行列式等于全部特征值之积：' + vals.join(' × ') + ' = ' + prod + '。';
          ds = [
            { label: sum, why: '这是迹（特征值之和），不是行列式（特征值之积）。' },
            { label: pos * neg, why: '这是正负惯性指数的乘积，不是行列式。' },
            { label: 0, why: zero > 0 ? '本题有零特征值，正确乘积确实是 0；注意不能只看有正有负就猜 0。' : '本题没有零特征值，行列式不为 0。' },
            { label: n, why: '这是矩阵阶数，不是行列式。' },
            { label: prod + 1, why: '比正确值多 1。' }
          ];
        } else if (mode === 5) {
          q = '设 A 为 ' + n + ' 阶实对称矩阵，特征值为 ' + vals.join(', ') + '，则正、负惯性指数之差 p−q 为（　）。';
          correct = pos - neg;
          explain = '正惯性指数 p=' + pos + '，负惯性指数 q=' + neg + '，故 p−q=' + (pos - neg) + '。';
          ds = [
            { label: rank, why: '这是秩 p+q，不是 p−q。' },
            { label: pos, why: '这是正惯性指数 p，不是 p−q。' },
            { label: neg, why: '这是负惯性指数 q，不是 p−q。' },
            { label: n, why: '这是矩阵阶数，不是 p−q。' },
            { label: pos + neg, why: '这是 p+q（秩），不是 p−q。' }
          ];
        } else {
          q = '设 A 为 ' + n + ' 阶实对称矩阵，特征值为 ' + vals.join(', ') + '，则 A 的正惯性指数与负惯性指数分别为（　）。';
          correct = 'p=' + pos + ', q=' + neg;
          explain = '正特征值有 ' + pos + ' 个，负特征值有 ' + neg + ' 个，故 p=' + pos + ', q=' + neg + '。';
          ds = [
            { label: 'p=' + neg + ', q=' + pos, why: '把正负惯性指数弄反了。' },
            { label: 'p=' + pos + ', q=' + zero, why: '把零特征值个数当成负惯性指数了。' },
            { label: 'p=' + rank + ', q=' + neg, why: '把秩当成正惯性指数了。' },
            { label: 'p=' + pos + ', q=' + rank, why: '把秩当成负惯性指数了。' }
          ];
        }

        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 2. 2x2 对称矩阵 [[a,b],[b,a]]：行列式/迹/特征值/正惯性/定性 */
    {
      id: 'p_sym2x2', type: 'param',
      generator: function () {
        var a = rnd(2, 7), b = rnd(1, 8);
        var det = a * a - b * b, trace = 2 * a;
        var e1 = a + b, e2 = a - b;
        var p = (e1 > 0 ? 1 : 0) + (e2 > 0 ? 1 : 0);
        var mode = rnd(0, 4);
        var q, correct, explain, ds = [];

        if (mode === 0) {
          q = '设 A = [[' + a + ', ' + b + '], [' + b + ', ' + a + ']]，则 |A| =（　）。';
          correct = det;
          explain = '|A| = ' + a + '×' + a + ' − ' + b + '×' + b + ' = ' + det + '。';
          ds = [
            { label: trace, why: '这是迹（主对角元之和），不是行列式。' },
            { label: a * b, why: '这是交叉项乘积，不是行列式。' },
            { label: a * a + b * b, why: '符号错了：行列式是 a²−b²，不是 a²+b²。' },
            { label: 0, why: '行列式不一定为 0，需计算 a²−b²。' }
          ];
        } else if (mode === 1) {
          q = '设 A = [[' + a + ', ' + b + '], [' + b + ', ' + a + ']]，则 tr(A) =（　）。';
          correct = trace;
          explain = '迹 = 主对角元之和 = ' + a + ' + ' + a + ' = ' + trace + '。';
          ds = [
            { label: det, why: '这是行列式，不是迹。' },
            { label: e1, why: '这是一个特征值，不是迹（迹是两个特征值之和）。' },
            { label: e2, why: '这是另一个特征值，不是迹。' },
            { label: a, why: '只取了一个对角元，迹要把两个对角元相加。' }
          ];
        } else if (mode === 2) {
          q = '设 A = [[' + a + ', ' + b + '], [' + b + ', ' + a + ']]，则 A 的特征值为（　）。';
          correct = '(' + e1 + ', ' + e2 + ')';
          explain = '特征多项式 (λ−' + a + ')²−' + b + '²=0，解得 λ=' + e1 + ' 与 λ=' + e2 + '。';
          ds = [
            { label: '(' + a + ', ' + b + ')', why: '把对角元和交叉元直接当特征值，错误。' },
            { label: '(' + det + ', ' + trace + ')', why: '把行列式和迹当特征值，错误。' },
            { label: '(0, ' + trace + ')', why: '误以为有一个零特征值。' },
            { label: '(' + a + ', ' + a + ')', why: '忽略交叉项对特征值的影响。' }
          ];
        } else if (mode === 3) {
          q = '设 A = [[' + a + ', ' + b + '], [' + b + ', ' + a + ']]，则 A 的正惯性指数为（　）。';
          correct = p;
          explain = '特征值为 ' + e1 + ' 和 ' + e2 + '，其中 ' + e1 + '>0；' + e2 + (e2 > 0 ? '>0' : (e2 === 0 ? '=0' : '≤0')) + '，故正惯性指数 p=' + p + '。';
          ds = [
            { label: 2 - p, why: '需根据两个特征值的正负判断，不能简单取补。' },
            { label: 2, why: '只有当两个特征值都为正（即 a>b）时才是 2。' },
            { label: 1, why: '只有当 a−b≤0 且 a+b>0 时才是 1。' },
            { label: 0, why: 'a+b=' + e1 + '>0，正惯性指数不可能为 0。' }
          ];
        } else {
          q = '设 A = [[' + a + ', ' + b + '], [' + b + ', ' + a + ']]，则 A 是（　）。';
          var type = (e2 > 0) ? '正定' : (e2 === 0 ? '半正定但非正定' : '不定');
          correct = type;
          explain = '特征值为 ' + e1 + ' 和 ' + e2 + '。' + (e2 > 0 ? '两特征值全正，故正定。' : (e2 === 0 ? '特征值为正和非零与零，故半正定但非正定。' : '特征值一正一负，故不定。'));
          ds = [
            { label: '正定', why: '正定要求两个特征值都大于 0，本题 e2=' + e2 + '。' },
            { label: '半正定但非正定', why: '半正定要求全部特征值 ≥0 且至少一个为 0。' },
            { label: '不定', why: '不定要求特征值有正有负。' },
            { label: '负定', why: 'a+b=' + e1 + '>0，不可能是负定。' }
          ];
        }

        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 3. 一般 2x2 矩阵：行列式/迹/|2A|/秩/tr(A^2) */
    {
      id: 'p_2x2_det', type: 'param',
      generator: function () {
        var a, b, c, d;
        do { a = rnd(-4, 5); b = rnd(-4, 5); c = rnd(-4, 5); d = rnd(-4, 5); } while (a === 0 && b === 0 && c === 0 && d === 0);
        var det = a * d - b * c, trace = a + d;
        var rank = (det !== 0) ? 2 : 1;
        var trA2 = a * a + d * d + 2 * b * c;
        var mode = rnd(0, 4);
        var q, correct, explain, ds = [];

        if (mode === 0) {
          q = '设 A = [[' + a + ', ' + b + '], [' + c + ', ' + d + ']]，则 |A| =（　）。';
          correct = det;
          explain = '2 阶行列式 = 主对角线乘积 − 副对角线乘积 = ' + a + '×' + d + ' − ' + b + '×' + c + ' = ' + det + '。';
          ds = [
            { label: trace, why: '这是主对角元之和，不是行列式。' },
            { label: a * d + b * c, why: '符号错了：行列式是 ad−bc，不是 ad+bc。' },
            { label: a + b + c + d, why: '这是所有元素之和，不是行列式。' },
            { label: 0, why: '行列式不一定为 0，需具体计算 ad−bc。' }
          ];
        } else if (mode === 1) {
          q = '设 A = [[' + a + ', ' + b + '], [' + c + ', ' + d + ']]，则 tr(A) =（　）。';
          correct = trace;
          explain = '迹 = 主对角元之和 = ' + a + ' + ' + d + ' = ' + trace + '。';
          ds = [
            { label: det, why: '这是行列式，不是迹。' },
            { label: a + b + c + d, why: '这是所有元素之和，不是主对角元之和。' },
            { label: a, why: '只取了一个对角元。' },
            { label: d, why: '只取了一个对角元。' }
          ];
        } else if (mode === 2) {
          q = '设 A = [[' + a + ', ' + b + '], [' + c + ', ' + d + ']]，则 |2A| =（　）。';
          correct = 4 * det;
          explain = '2 阶矩阵数乘 2：|2A| = 2^2 |A| = 4×' + det + ' = ' + (4 * det) + '。';
          ds = [
            { label: 2 * det, why: '数乘 2 作用于 2 阶矩阵，行列式应乘 2^2=4，不是乘 2。' },
            { label: det, why: '忽略了数乘 2。' },
            { label: 8 * det, why: '指数错了，应为 2^2 而不是 2^3。' },
            { label: 0, why: '只有当 det=0 时 |2A| 才为 0。' }
          ];
        } else if (mode === 3) {
          q = '设 A = [[' + a + ', ' + b + '], [' + c + ', ' + d + ']]，则 r(A) =（　）。';
          correct = rank;
          explain = '|A|=' + det + (det !== 0 ? ' ≠ 0，故 A 满秩 r(A)=2。' : ' = 0，且 A 非零，故 r(A)=1。');
          ds = [
            { label: 0, why: 'A 不是零矩阵，秩不为 0。' },
            { label: 1, why: det !== 0 ? 'det≠0 时秩为 2，不是 1。' : 'det=0 且矩阵非零，秩为 1。' },
            { label: 2, why: det === 0 ? 'det=0 时矩阵不满秩，秩为 1。' : 'det≠0 时秩为 2。' },
            { label: 3, why: '2 阶矩阵的秩最大为 2，不可能为 3。' }
          ];
        } else {
          q = '设 A = [[' + a + ', ' + b + '], [' + c + ', ' + d + ']]，则 tr(A^2) =（　）。';
          correct = trA2;
          explain = 'tr(A^2)=a^2+2bc+d^2 = ' + a + '^2+2×' + b + '×' + c + '+' + d + '^2 = ' + trA2 + '。';
          ds = [
            { label: trace * trace, why: '这是 tr(A)^2，不等于 tr(A^2)；还要减去 2det=' + (2 * det) + '。' },
            { label: det, why: '这是 det(A)，不是 tr(A^2)。' },
            { label: a * a + d * d, why: '漏掉了 2bc 项。' },
            { label: 2 * trace, why: '误把迹乘 2，不是 A^2 的迹。' }
          ];
        }

        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 4. 对角矩阵 diag(...) 度量 */
    {
      id: 'p_diag_metrics', type: 'param',
      generator: function () {
        var n = rnd(3, 4);
        var vals = [], i;
        for (i = 0; i < n; i++) vals.push(rnd(-4, 6));
        var allZero = true;
        for (i = 0; i < n; i++) if (vals[i] !== 0) allZero = false;
        if (allZero) vals[0] = rnd(1, 5);
        var pos = 0, neg = 0, zero = 0, sum = 0, prod = 1;
        for (i = 0; i < n; i++) {
          var v = vals[i]; if (v > 0) pos++; else if (v < 0) neg++; else zero++;
          sum += v; prod *= v;
        }
        var rank = pos + neg;
        var mode = rnd(0, 4);
        var q, correct, explain, ds = [];

        if (mode === 0) {
          q = '设 A = diag(' + vals.join(', ') + ')，则 A 的正惯性指数为（　）。';
          correct = pos;
          explain = '对角矩阵的特征值就是对角元，其中有 ' + pos + ' 个正数，故 p=' + pos + '。';
          ds = [
            { label: neg, why: '这是负惯性指数。' },
            { label: n, why: '这是矩阵阶数。' },
            { label: rank, why: '这是秩（p+q）。' },
            { label: pos + 1, why: '多算了 1。' }
          ];
        } else if (mode === 1) {
          q = '设 A = diag(' + vals.join(', ') + ')，则 A 的负惯性指数为（　）。';
          correct = neg;
          explain = '对角元中有 ' + neg + ' 个负数，故 q=' + neg + '。';
          ds = [
            { label: pos, why: '这是正惯性指数。' },
            { label: n, why: '这是矩阵阶数。' },
            { label: rank, why: '这是秩。' },
            { label: neg + 1, why: '多算了 1。' }
          ];
        } else if (mode === 2) {
          q = '设 A = diag(' + vals.join(', ') + ')，则 r(A) =（　）。';
          correct = rank;
          explain = '对角矩阵的秩等于非零对角元的个数：' + rank + '。';
          ds = [
            { label: n, why: '有零对角元时秩小于 n。' },
            { label: pos, why: '只数了正对角元。' },
            { label: neg, why: '只数了负对角元。' },
            { label: zero, why: '这是零对角元个数，不是秩。' }
          ];
        } else if (mode === 3) {
          q = '设 A = diag(' + vals.join(', ') + ')，则 |A| =（　）。';
          correct = prod;
          explain = '对角矩阵行列式等于对角元乘积：' + vals.join('×') + ' = ' + prod + '。';
          ds = [
            { label: sum, why: '这是迹，不是行列式。' },
            { label: rank, why: '这是秩，不是行列式。' },
            { label: 0, why: zero > 0 ? '本题有零对角元，正确乘积确实是 0。' : '本题没有零对角元，行列式不为 0。' },
            { label: n, why: '这是阶数，不是行列式。' }
          ];
        } else {
          q = '设 A = diag(' + vals.join(', ') + ')，则 tr(A) =（　）。';
          correct = sum;
          explain = '迹等于主对角元之和 = ' + vals.join(' + ') + ' = ' + sum + '。';
          ds = [
            { label: prod, why: '这是行列式，不是迹。' },
            { label: rank, why: '这是秩，不是迹。' },
            { label: pos - neg, why: '这是 p−q，不是迹。' },
            { label: sum + 1, why: '多算了 1。' }
          ];
        }

        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 5. 齐次方程组基础解系/解空间维数/自由变量 */
    {
      id: 'p_nullity', type: 'param',
      generator: function () {
        var n = rnd(3, 7), r = rnd(1, n - 1), k = n - r;
        var mode = rnd(0, 3);
        var q, correct, explain, ds = [];

        if (mode === 0) {
          q = '设 A 为 ' + n + '×' + n + ' 矩阵，r(A)=' + r + '，则齐次线性方程组 Ax=0 的基础解系含（　）个向量。';
          correct = k;
          explain = '基础解系所含向量个数 = n − r(A) = ' + n + ' − ' + r + ' = ' + k + '。';
          ds = [
            { label: r, why: '这是矩阵的秩，不是基础解系所含向量个数。' },
            { label: n, why: '这是未知数个数，不是基础解系个数。' },
            { label: k + 1, why: '比 n−r(A) 多 1。' },
            { label: k - 1, why: '比 n−r(A) 少 1。' }
          ];
        } else if (mode === 1) {
          q = '设 A 为 ' + n + '×' + n + ' 矩阵，r(A)=' + r + '，则 Ax=0 的解空间维数为（　）。';
          correct = k;
          explain = '解空间维数 = n − r(A) = ' + n + ' − ' + r + ' = ' + k + '。';
          ds = [
            { label: r, why: '这是秩，不是解空间维数。' },
            { label: n, why: '这是未知数个数。' },
            { label: k + 1, why: '多加了 1。' },
            { label: k - 1, why: '少加了 1。' }
          ];
        } else if (mode === 2) {
          q = '设 A 为 ' + n + '×' + n + ' 矩阵，r(A)=' + r + '，则自由变量个数为（　）。';
          correct = k;
          explain = '自由变量个数 = n − r(A) = ' + k + '。';
          ds = [
            { label: r, why: '这是主元个数（秩），不是自由变量个数。' },
            { label: n, why: '这是总变量个数。' },
            { label: k + 1, why: '多加了 1。' },
            { label: k - 1, why: '少加了 1。' }
          ];
        } else {
          q = '设 A 为 ' + n + '×' + n + ' 矩阵，r(A)=' + r + '，且 Ax=b 有解，则通解中自由参数个数为（　）。';
          correct = k;
          explain = '有解时通解含自由参数个数 = n − r(A) = ' + k + '。';
          ds = [
            { label: r, why: '这是系数矩阵的秩，不是自由参数个数。' },
            { label: n, why: '这是未知数总数。' },
            { label: k + 1, why: '多加了 1。' },
            { label: k - 1, why: '少加了 1。' }
          ];
        }

        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 6. 行列式数乘/伴随/逆/转置 */
    {
      id: 'p_scale_det', type: 'param',
      generator: function () {
        var n = rnd(3, 4), k = rnd(2, 3), d = rnd(2, 5);
        var mode = rnd(0, 4);
        var q, correct, explain, ds = [];

        if (mode === 0) {
          q = '设 A 为 ' + n + ' 阶方阵，|A|=' + d + '，则 |' + k + 'A| =（　）。';
          correct = Math.pow(k, n) * d;
          explain = '|kA| = k^n |A| = ' + k + '^' + n + ' × ' + d + ' = ' + correct + '。';
          ds = [
            { label: k * d, why: '只乘了一次 k，数乘矩阵行列式要乘 k^n。' },
            { label: Math.pow(k, n - 1) * d, why: '指数应为 n 而不是 n−1。' },
            { label: d, why: '忽略了数乘 k 对行列式的影响。' },
            { label: Math.pow(k, n) + d, why: '把乘法当成了加法。' }
          ];
        } else if (mode === 1) {
          q = '设 A 为 ' + n + ' 阶方阵，|A|=' + d + '，则 |A*| =（　）。';
          correct = Math.pow(d, n - 1);
          explain = '|A*| = |A|^{n−1} = ' + d + '^' + (n - 1) + ' = ' + correct + '。';
          ds = [
            { label: d, why: '|A*| = |A|^{n−1}，不是 |A| 本身。' },
            { label: Math.pow(d, n), why: '指数应为 n−1 而不是 n。' },
            { label: Math.pow(d, n - 2), why: '指数应为 n−1 而不是 n−2。' },
            { label: 0, why: '|A|≠0，故 |A*|≠0。' }
          ];
        } else if (mode === 2) {
          q = '设 A 为 ' + n + ' 阶方阵，|A|=' + d + '，则 |' + k + 'A*| =（　）。';
          correct = Math.pow(k, n) * Math.pow(d, n - 1);
          explain = '|A*|=|A|^{n−1}，|kA*|=k^n|A*| = ' + k + '^' + n + ' × ' + d + '^' + (n - 1) + ' = ' + correct + '。';
          ds = [
            { label: k * Math.pow(d, n - 1), why: '数乘 k 作用于 n 阶矩阵，应乘 k^n。' },
            { label: Math.pow(k, n - 1) * Math.pow(d, n - 1), why: '指数应为 n 而不是 n−1。' },
            { label: Math.pow(d, n - 1), why: '忽略了数乘 k。' },
            { label: Math.pow(k, n) * d, why: '伴随矩阵行列式是 |A|^{n−1}，不是 |A|。' }
          ];
        } else if (mode === 3) {
          q = '设 A 为 ' + n + ' 阶方阵，|A|=' + d + '，则 |A^2| =（　）。';
          correct = d * d;
          explain = '|A^2| = |A|^2 = ' + d + '^2 = ' + (d * d) + '。';
          ds = [
            { label: 2 * d, why: '误把平方当成了乘 2。' },
            { label: d, why: '忽略了平方。' },
            { label: Math.pow(d, n), why: '这是 |A|^{n}，不是 |A^2|。' },
            { label: 0, why: '|A|≠0，故 |A^2|≠0。' }
          ];
        } else {
          q = '设 A 为 ' + n + ' 阶方阵，|A|=' + d + '，则 |A^{-1}| =（　）。';
          correct = '1/' + d;
          explain = '|A^{-1}| = 1/|A| = 1/' + d + '。';
          ds = [
            { label: d, why: '逆矩阵行列式是倒数，不是本身。' },
            { label: -d, why: '取逆不改变符号。' },
            { label: d * d, why: '这是 |A|^2，不是 |A^{-1}|。' },
            { label: 0, why: '|A|≠0，故逆矩阵行列式非零。' }
          ];
        }

        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 7. A^2=kA 特征值 / A^2=0 最大秩 */
    {
      id: 'p_poly_eq', type: 'param',
      generator: function () {
        var mode = rnd(0, 2);
        if (mode === 0) {
          var k = rnd(2, 6);
          var q = '设 A 为 n 阶方阵，且 A^2 = ' + k + 'A，则 A 的特征值只能是（　）。';
          var correct = '0 或 ' + k;
          var ds = [
            { label: '0 或 1', why: '忽略了系数 ' + k + '，方程是 λ²=' + k + 'λ。' },
            { label: '±' + k, why: '误把 λ²=' + k + 'λ 当成了 λ²=' + k + '²。' },
            { label: '全为 ' + k, why: '漏掉了 λ=0 的可能。' },
            { label: '全为 0', why: 'A 不一定幂零，特征值可为 ' + k + '。' }
          ];
          var built = mkOpts(correct, ds, 4);
          return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer,
            explain: '由 A^2=' + k + 'A，对特征值 λ 有 λ²=' + k + 'λ，即 λ(λ−' + k + ')=0，故 λ 只能是 0 或 ' + k + '。' };
        } else {
          var n = rnd(3, 6), maxR = Math.floor(n / 2);
          var q2 = '设 A 为 ' + n + ' 阶方阵，且 A^2=0，则 r(A) 的最大值为（　）。';
          var ds2 = [
            { label: n, why: 'Im(A)⊆Ker(A)，秩不可能为 n。' },
            { label: n - 1, why: '秩最大为 floor(n/2)，不是 n−1。' },
            { label: 1, why: n >= 4 ? 'n≥4 时最大秩可达 floor(n/2)>1。' : '需用 r(A)≤floor(n/2) 判断。' },
            { label: 0, why: 'A 可以非零，秩不一定为 0。' },
            { label: maxR + 1, why: '比最大值多 1。' }
          ];
          var built2 = mkOpts(maxR, ds2, 4);
          return { kind: 'choice', badge: '选择题', q: q2, options: built2.options, answer: built2.answer,
            explain: 'A^2=0 ⇒ Im(A)⊆Ker(A)。由 r(A)+dim Ker(A)=' + n + ' 且 r(A)≤dim Ker(A)，得 2r(A)≤' + n + '，故 r(A)≤floor(' + n + '/2)=' + maxR + '。' };
        }
      }
    },

    /* 8. 秩-零化度定理 */
    {
      id: 'p_rank_nullity_T', type: 'param',
      generator: function () {
        var n = rnd(3, 7), k = rnd(0, n - 1), d = n - k;
        var q = '设 T 是 ' + n + ' 维线性空间 V 上的线性变换，且 dim ker(T)=' + k + '，则 dim Im(T) =（　）。';
        var ds = [
          { label: k, why: '这是核的维数，不是像的维数。' },
          { label: n, why: '这是定义域的维数。' },
          { label: d + 1, why: '秩-零化度定理是 dim Im=dim V−dim ker，不是加 1。' },
          { label: d - 1, why: '比正确值少 1。' }
        ];
        var built = mkOpts(d, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer,
          explain: '由秩-零化度定理：dim Im(T)=dim V−dim ker(T)=' + n + '−' + k + '=' + d + '。' };
      }
    },

    /* 9. 三维向量组秩 */
    {
      id: 'p_vec_rank', type: 'param',
      generator: function () {
        var mode = rnd(0, 1);
        var a = rnd(1, 4), b = rnd(1, 4), c = rnd(1, 4), m = rnd(2, 4);
        var v1, v2, v3, rank, explain;
        if (mode === 0) {
          v1 = [a, 0, 0]; v2 = [m * a, 0, 0]; v3 = [0, b, c];
          rank = 2;
          explain = 'α2=' + m + 'α1，二者成比例；α3 与 α1 不成比例，极大无关组含 2 个向量，秩为 2。';
        } else {
          v1 = [a, 0, 0]; v2 = [0, b, 0]; v3 = [0, 0, c];
          rank = 3;
          explain = 'α1,α2,α3 分别沿不同坐标轴，线性无关，故秩为 3。';
        }
        var q = '设向量组 α1=(' + v1.join(',') + '), α2=(' + v2.join(',') + '), α3=(' + v3.join(',') + ')，则 r(α1,α2,α3) =（　）。';
        var ds = mode === 0 ? [
          { label: 1, why: '虽然有两个成比例，但还有第三个独立向量，秩不是 1。' },
          { label: 3, why: 'α2=' + m + 'α1，二者成比例，秩不是 3。' },
          { label: 0, why: '非零向量组秩至少为 1。' },
          { label: 4, why: '只有 3 个向量，秩不可能为 4。' }
        ] : [
          { label: 1, why: '三个向量两两不成比例且线性无关，秩不是 1。' },
          { label: 2, why: '三个向量线性无关，秩应为 3。' },
          { label: 0, why: '非零向量组秩至少为 1。' },
          { label: 4, why: '只有 3 个向量，秩不可能为 4。' }
        ];
        var built = mkOpts(rank, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 10. 一般 2x2 实对称矩阵正定性/惯性指数/秩/行列式 */
    {
      id: 'p_pd2x2', type: 'param',
      generator: function () {
        var a, b, c;
        do { a = rnd(-2, 5); b = rnd(-3, 4); c = rnd(-2, 5); } while (a === 0 && b === 0 && c === 0);
        var tr = a + c, det = a * c - b * b;
        var p, qn, rank;
        if (det < 0) { p = 1; qn = 1; rank = 2; }
        else if (det > 0) {
          rank = 2;
          if (tr > 0) { p = 2; qn = 0; } else { p = 0; qn = 2; }
        } else {
          if (a === 0 && c === 0) { p = 0; qn = 0; rank = 0; }
          else if (tr > 0) { p = 1; qn = 0; rank = 1; }
          else if (tr < 0) { p = 0; qn = 1; rank = 1; }
          else { p = 0; qn = 0; rank = 0; }
        }
        var mode = rnd(0, 3);
        var q, correct, explain, ds = [];
        if (mode === 0) {
          q = '设实对称矩阵 A = [[' + a + ', ' + b + '], [' + b + ', ' + c + ']]，则 A 的正惯性指数为（　）。';
          correct = p;
          explain = 'tr(A)=' + tr + '，|A|=' + det + '；由 2×2 实对称矩阵特征值符号判断，正惯性指数 p=' + p + '。';
          ds = [
            { label: qn, why: '这是负惯性指数。' },
            { label: rank, why: '这是秩 p+q，不是 p。' },
            { label: 2, why: p === 2 ? '这题 p 确实是 2，但需按矩阵计算。' : '特征值不全正，p 不为 2。' },
            { label: 0, why: p === 0 ? '这题 p 确实是 0，但需按矩阵计算。' : '有正特征值，p 不为 0。' }
          ];
        } else if (mode === 1) {
          q = '设实对称矩阵 A = [[' + a + ', ' + b + '], [' + b + ', ' + c + ']]，则 A 的负惯性指数为（　）。';
          correct = qn;
          explain = 'tr(A)=' + tr + '，|A|=' + det + '；负惯性指数 q=' + qn + '。';
          ds = [
            { label: p, why: '这是正惯性指数。' },
            { label: rank, why: '这是秩。' },
            { label: 2, why: qn === 2 ? '这题 q 确实是 2，但需按矩阵计算。' : '负特征值不足 2 个。' },
            { label: 0, why: qn === 0 ? '这题 q 确实是 0，但需按矩阵计算。' : '有负特征值，q 不为 0。' }
          ];
        } else if (mode === 2) {
          q = '设实对称矩阵 A = [[' + a + ', ' + b + '], [' + b + ', ' + c + ']]，则 r(A) =（　）。';
          correct = rank;
          explain = '|A|=' + det + '，' + (det !== 0 ? '行列式非零，故秩为 2。' : (a === 0 && c === 0 ? 'A 为零矩阵，秩为 0。' : '行列式为零且矩阵非零，秩为 1。'));
          ds = [
            { label: 0, why: rank === 0 ? '这题确实是 0。' : 'A 非零，秩不为 0。' },
            { label: 1, why: rank === 1 ? '这题确实是 1。' : (det !== 0 ? 'det≠0 时秩为 2。' : 'A 是零矩阵，秩为 0。') },
            { label: 2, why: rank === 2 ? '这题确实是 2。' : 'det=0 时不满秩。' },
            { label: 3, why: '2 阶矩阵秩最大为 2。' }
          ];
        } else {
          q = '设实对称矩阵 A = [[' + a + ', ' + b + '], [' + b + ', ' + c + ']]，则 |A| =（　）。';
          correct = det;
          explain = '2 阶行列式 = ' + a + '×' + c + ' − ' + b + '^2 = ' + det + '。';
          ds = [
            { label: tr, why: '这是迹，不是行列式。' },
            { label: a * c + b * b, why: '符号错了：行列式是 ac−b²。' },
            { label: b, why: '这不是行列式。' },
            { label: 0, why: '行列式不一定为 0。' }
          ];
        }
        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 11. 内积与模方 */
    {
      id: 'p_inner_prod', type: 'param',
      generator: function () {
        var u = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)];
        var v = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)];
        while (u[0] === 0 && u[1] === 0 && u[2] === 0) u[0] = rnd(1, 4);
        while (v[0] === 0 && v[1] === 0 && v[2] === 0) v[0] = rnd(1, 4);
        var dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
        var nu2 = u[0] * u[0] + u[1] * u[1] + u[2] * u[2];
        var nv2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
        var mode = rnd(0, 2);
        var q, correct, explain, ds = [];
        if (mode === 0) {
          q = '设 α=(' + u.join(',') + ')，β=(' + v.join(',') + ')，则 α·β =（　）。';
          correct = dot;
          explain = '内积 α·β = ' + u[0] + '×' + v[0] + '+' + u[1] + '×' + v[1] + '+' + u[2] + '×' + v[2] + ' = ' + dot + '。';
          ds = [
            { label: nu2, why: '这是 ||α||^2，不是 α·β。' },
            { label: nv2, why: '这是 ||β||^2，不是 α·β。' },
            { label: u[0] + u[1] + u[2] + v[0] + v[1] + v[2], why: '这是坐标之和，不是内积。' },
            { label: 0, why: dot === 0 ? '本题确实正交，但需按内积公式算。' : '本题内积不为 0。' }
          ];
        } else if (mode === 1) {
          q = '设 α=(' + u.join(',') + ')，则 ||α||^2 =（　）。';
          correct = nu2;
          explain = '||α||^2 = ' + u[0] + '^2+' + u[1] + '^2+' + u[2] + '^2 = ' + nu2 + '。';
          ds = [
            { label: (u[0] + u[1] + u[2]) * (u[0] + u[1] + u[2]), why: '这是坐标和平方，不是模方。' },
            { label: u[0] * u[0] + u[1] * u[1], why: '漏掉了第三个坐标平方。' },
            { label: nu2 + 1, why: '多加了 1。' },
            { label: 0, why: '非零向量模方不为 0。' }
          ];
        } else {
          var sumv = [u[0] + v[0], u[1] + v[1], u[2] + v[2]];
          var ns2 = sumv[0] * sumv[0] + sumv[1] * sumv[1] + sumv[2] * sumv[2];
          q = '设 α=(' + u.join(',') + ')，β=(' + v.join(',') + ')，则 ||α+β||^2 =（　）。';
          correct = ns2;
          explain = 'α+β=(' + sumv.join(',') + ')，||α+β||^2=' + ns2 + '。';
          ds = [
            { label: nu2 + nv2, why: '这是 ||α||^2+||β||^2，漏掉了 2α·β=' + (2 * dot) + '。' },
            { label: nu2 + nv2 - 2 * dot, why: '这是 ||α−β||^2。' },
            { label: ns2 + 1, why: '多加了 1。' },
            { label: 0, why: 'α+β 不一定为零向量。' }
          ];
        }
        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 12. 特征值多项式：tr(A^2), |A+E|, |A−2E|, |A^2| */
    {
      id: 'p_poly_eig', type: 'param',
      generator: function () {
        var n = rnd(3, 4), vals = [], i;
        for (i = 0; i < n; i++) vals.push(rnd(-3, 5));
        var sum = 0, sum2 = 0, prod = 1, prodPlus = 1, prodMinus = 1;
        for (i = 0; i < n; i++) {
          var v = vals[i];
          sum += v; sum2 += v * v; prod *= v;
          prodPlus *= (v + 1); prodMinus *= (v - 2);
        }
        var mode = rnd(0, 3);
        var q, correct, explain, ds = [];
        if (mode === 0) {
          q = '设 A 为 ' + n + ' 阶矩阵，特征值为 ' + vals.join(', ') + '，则 tr(A^2) =（　）。';
          correct = sum2;
          explain = 'A^2 的特征值为 λ_i^2，tr(A^2)=Σλ_i^2 = ' + vals.map(function (v) { return v * v; }).join('+') + ' = ' + sum2 + '。';
          ds = [
            { label: sum * sum, why: '这是 (tr A)^2，不等于 tr(A^2)；还差 2Σ_{i<j}λ_iλ_j。' },
            { label: sum, why: '这是 tr(A)，不是 tr(A^2)。' },
            { label: prod, why: '这是 |A|，不是 tr(A^2)。' },
            { label: sum2 + 1, why: '多加了 1。' }
          ];
        } else if (mode === 1) {
          q = '设 A 为 ' + n + ' 阶矩阵，特征值为 ' + vals.join(', ') + '，则 |A+E| =（　）。';
          correct = prodPlus;
          explain = 'A+E 的特征值为 λ_i+1，行列式等于特征值之积 = ' + prodPlus + '。';
          ds = [
            { label: prod + 1, why: '不是 |A|+1，而是 Π(λ_i+1)。' },
            { label: prod, why: '这是 |A|，不是 |A+E|。' },
            { label: sum + 1, why: '这是 tr(A)+1，不是行列式。' },
            { label: prodPlus + 1, why: '多加了 1。' }
          ];
        } else if (mode === 2) {
          q = '设 A 为 ' + n + ' 阶矩阵，特征值为 ' + vals.join(', ') + '，则 |A−2E| =（　）。';
          correct = prodMinus;
          explain = 'A−2E 的特征值为 λ_i−2，|A−2E|=Π(λ_i−2)=' + prodMinus + '。';
          ds = [
            { label: prod - 2, why: '不是 |A|−2，而是 Π(λ_i−2)。' },
            { label: prod, why: '这是 |A|，不是 |A−2E|。' },
            { label: sum - 2, why: '这是 tr(A)−2，不是行列式。' },
            { label: prodMinus + 1, why: '多加了 1。' }
          ];
        } else {
          q = '设 A 为 ' + n + ' 阶矩阵，特征值为 ' + vals.join(', ') + '，则 |A^2| =（　）。';
          correct = prod * prod;
          explain = 'A^2 的特征值为 λ_i^2，|A^2|=(Πλ_i)^2=' + (prod * prod) + '。';
          ds = [
            { label: prod, why: '这是 |A|，不是 |A^2|。' },
            { label: 2 * prod, why: '误把平方当成了乘 2。' },
            { label: sum2, why: '这是 tr(A^2)，不是 |A^2|。' },
            { label: prod * prod + 1, why: '多加了 1。' }
          ];
        }
        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 13. 伴随矩阵的秩 */
    {
      id: 'p_rank_Astar', type: 'param',
      generator: function () {
        var n = rnd(3, 6);
        var mode = rnd(0, 2);
        var r, ans, explain;
        if (mode === 0) { r = n; ans = n; explain = 'r(A)=n 时 A 可逆，A* 也可逆，r(A*)=' + n + '。'; }
        else if (mode === 1) { r = n - 1; ans = 1; explain = 'r(A)=n−1 时，伴随矩阵秩 r(A*)=1。'; }
        else { r = rnd(1, Math.max(1, n - 2)); ans = 0; explain = 'r(A)<n−1 时，伴随矩阵秩 r(A*)=0。'; }
        var q = '设 A 为 ' + n + ' 阶方阵，r(A)=' + r + '，则 r(A*) =（　）。';
        var ds = [
          { label: 0, why: ans === 0 ? '这题确实是 0。' : '不是所有情况都为 0。' },
          { label: 1, why: ans === 1 ? '这题确实是 1。' : '只有 r(A)=n−1 时 r(A*)=1。' },
          { label: n, why: ans === n ? '这题确实是 n。' : '只有 r(A)=n 时 r(A*)=n。' },
          { label: n - 1, why: '伴随矩阵的秩不会等于 n−1。' }
        ];
        var built = mkOpts(ans, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 14. 正交矩阵行列式/数乘 */
    {
      id: 'p_orth_scale', type: 'param',
      generator: function () {
        var n = rnd(2, 5), k = rnd(2, 4);
        var mode = rnd(0, 2);
        var q, correct, explain, ds = [];
        if (mode === 0) {
          q = '设 Q 为 ' + n + ' 阶正交矩阵，则 |Q| =（　）。';
          correct = '±1';
          explain = '正交矩阵满足 Q^T Q=E，故 |Q|^2=1，|Q|=±1。';
          ds = [
            { label: '1', why: '只可能是旋转型；反射型为 −1。' },
            { label: '−1', why: '只可能是反射型；旋转型为 1。' },
            { label: '0', why: '正交矩阵可逆，行列式不为 0。' },
            { label: String(n), why: '阶数不是行列式的值。' }
          ];
        } else if (mode === 1) {
          q = '设 Q 为 ' + n + ' 阶正交矩阵，k=' + k + '，则 |' + k + 'Q| =（　）。';
          correct = '±' + Math.pow(k, n);
          explain = '|Q|=±1，|' + k + 'Q| = ' + k + '^' + n + '|Q| = ±' + Math.pow(k, n) + '。';
          ds = [
            { label: '±' + k, why: '数乘矩阵行列式要乘 k^n，不是 k。' },
            { label: String(Math.pow(k, n)), why: '漏了 ± 号，正交矩阵行列式可正可负。' },
            { label: '0', why: '正交矩阵可逆，数乘后仍可逆。' },
            { label: '±' + Math.pow(k, n - 1), why: '指数应为 n，不是 n−1。' }
          ];
        } else {
          q = '设 Q 为 ' + n + ' 阶正交矩阵，则 |Q^T Q| =（　）。';
          correct = '1';
          explain = 'Q^T Q=E，|E|=1。';
          ds = [
            { label: '0', why: 'Q^T Q=E 可逆。' },
            { label: '±1', why: 'Q^T Q 恰好是单位矩阵，行列式固定为 1。' },
            { label: String(n), why: '这是阶数，不是行列式。' },
            { label: '-1', why: '单位矩阵行列式为 1。' }
          ];
        }
        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 15. 3x3 三角矩阵行列式 */
    {
      id: 'p_tri_det3', type: 'param',
      generator: function () {
        var a = rnd(-4, 5), b = rnd(-4, 5), c = rnd(-4, 5);
        if (a === 0 && b === 0 && c === 0) a = 2;
        var d = a * b * c;
        var upper = rnd(0, 1) === 1;
        var m = upper
          ? '[' + a + ', 2, 1; 0, ' + b + ', -3; 0, 0, ' + c + ']'
          : '[' + a + ', 0, 0; 2, ' + b + ', 0; 1, -3, ' + c + ']';
        var q = '计算行列式 |' + m + '| =（　）。';
        var ds = [
          { label: a + b + c, why: '这是对角元之和（迹），不是三角矩阵的行列式。' },
          { label: -d, why: '上/下三角矩阵行列式直接等于对角元乘积，不需要额外变号。' },
          { label: 0, why: '对角元乘积不为 0。' },
          { label: d + 1, why: '多加了 1。' }
        ];
        var built = mkOpts(d, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer,
          explain: '三角矩阵的行列式等于主对角元乘积：' + a + '×' + b + '×' + c + ' = ' + d + '。' };
      }
    },

    /* 16. 特征值与矩阵方程 f(A)=0 */
    {
      id: 'p_char_poly_val', type: 'param',
      generator: function () {
        var c = rnd(1, 5);
        var q = '设 A 为 n 阶方阵，特征值 λ 满足 λ²−' + (c + 1) + 'λ+' + c + '=0，则 λ 的可能值为（　）。';
        var r1 = 1, r2 = c;
        var correct = '1 或 ' + c;
        var ds = [
          { label: c + ' 或 ' + (c + 1), why: '这是把方程常数项看错或不会因式分解。' },
          { label: '−1 或 −' + c, why: '符号反了，方程因式分解为 (λ−1)(λ−' + c + ')。' },
          { label: '全为 1', why: '漏了另一个根 λ=' + c + '。' },
          { label: '0 或 ' + c, why: 'λ=0 代入得常数项 ' + c + '≠0，不是根。' }
        ];
        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer,
          explain: '因式分解：λ²−' + (c + 1) + 'λ+' + c + '=(λ−1)(λ−' + c + ')=0，故 λ=1 或 ' + c + '。' };
      }
    },

    /* 17. 实对称 2x2 是否合同于 E */
    {
      id: 'p_cong_E_2x2', type: 'param',
      generator: function () {
        var a = rnd(1, 5), b = rnd(0, 3), c = rnd(1, 5);
        var det = a * c - b * b;
        var tr = a + c;
        var q = '设实对称矩阵 A = [[' + a + ', ' + b + '], [' + b + ', ' + c + ']]，则 A 与单位矩阵 E 合同吗？（　）';
        var isCong = (det > 0 && tr > 0);
        var correct = isCong ? '合同' : '不合同';
        var explain = isCong
          ? '顺序主子式 ' + a + '>0，|A|=' + det + '>0，故 A 正定，与 E 合同。'
          : '|A|=' + det + '，tr(A)=' + tr + '；' + (det <= 0 ? '行列式 ≤0 或非正定，' : '非正定，') + '不合同于 E。';
        var ds = isCong ? [
          { label: '不合同', why: 'A 正定（顺序主子式全正），正定实对称矩阵必合同于 E。' },
          { label: '仅相似', why: '合同与相似不同；本题问合同，且正定与 E 合同。' },
          { label: '无法判断', why: '顺序主子式全正即可判定正定并与 E 合同。' }
        ] : [
          { label: '合同', why: '合同于 E 等价于正定；本题 ' + (det <= 0 ? '|A|=' + det + '≤0，' : '') + '不满足正定条件。' },
          { label: '仅相似', why: '合同与相似不同。' },
          { label: '无法判断', why: '可用顺序主子式或特征值符号判断。' }
        ];
        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer, explain: explain };
      }
    },

    /* 18. 2x2 正交矩阵行列式与迹/特征值 */
    {
      id: 'p_rot2x2', type: 'param',
      generator: function () {
        var theta = [30, 45, 60, 90, 120, 135][rnd(0, 5)];
        var rad = theta * Math.PI / 180;
        var c = Math.round(Math.cos(rad) * 1000) / 1000;
        var s = Math.round(Math.sin(rad) * 1000) / 1000;
        var q = '设 A 为旋转矩阵 [[cos θ, −sin θ], [sin θ, cos θ]]，θ=' + theta + '°，则 |A| =（　）。';
        var correct = 1;
        var ds = [
          { label: '−1', why: '旋转矩阵行列式恒为 1；反射矩阵才是 −1。' },
          { label: '0', why: '旋转矩阵是正交矩阵，可逆，行列式不为 0。' },
          { label: '2', why: '行列式不可能是 2，正交矩阵行列式只能是 ±1。' }
        ];
        var built = mkOpts(correct, ds, 4);
        return { kind: 'choice', badge: '选择题', q: q, options: built.options, answer: built.answer,
          explain: '旋转矩阵满足 A^T A=E，且属于旋转型正交矩阵，故 |A|=cos²θ+sin²θ=1。' };
      }
    }

  ];

})();
