import { Lesson } from '../types/maths';

export const VOLUME_1_LESSONS: Lesson[] = [
  {
    id: 1,
    volume: 1,
    title: 'Applications of Matrices and Determinants',
    shortTitle: 'Matrices & Determinants',
    summary: 'Adjoint, inverse, rank of matrices, consistency of linear equations, and Cramer’s rule.',
    questionCount: 25,
    questions: [
      {
        id: '1-1',
        lessonId: 1,
        number: 1,
        prompt: 'If $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^9$, then the order of the square matrix $A$ is',
        options: ['$3$', '$4$', '$2$', '$5$'],
        correctIndex: 1,
        explanation: 'For a square matrix of order $n$, $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2}$. Comparing exponents gives $(n-1)^2 = 9 \\implies n - 1 = 3 \\implies n = 4$.'
      },
      {
        id: '1-2',
        lessonId: 1,
        number: 2,
        prompt: 'If $A$ is $3 \\times 3$ non-singular matrix such that $AA^T = A^T A$ and $B = A^{-1}A^T$, then $BB^T =$',
        options: ['$A$', '$B$', '$I_3$', '$B^T$'],
        correctIndex: 2,
        explanation: '$BB^T = (A^{-1}A^T)(A^{-1}A^T)^T = A^{-1}A^T A (A^{-1})^T = A^{-1}(AA^T)(A^T)^{-1} = I_3$.'
      },
      {
        id: '1-3',
        lessonId: 1,
        number: 3,
        prompt: 'If $A = \\begin{bmatrix} 3 & 5 \\\\ 1 & 2 \\end{bmatrix}$, $B = \\operatorname{adj} A$ and $C = 3A$, then $\\frac{|\\operatorname{adj} B|}{|C|} =$',
        options: ['$\\frac{1}{3}$', '$\\frac{1}{9}$', '$\\frac{1}{4}$', '$1$'],
        correctIndex: 1,
        explanation: '$|A| = 6 - 5 = 1$. Since $n = 2$, $|\\operatorname{adj} B| = |B| = |\\operatorname{adj} A| = |A| = 1$ and $|C| = |3A| = 3^2|A| = 9$. Hence $\\frac{|\\operatorname{adj} B|}{|C|} = \\frac{1}{9}$.'
      },
      {
        id: '1-4',
        lessonId: 1,
        number: 4,
        prompt: 'If $A\\begin{bmatrix} 1 & -2 \\\\ 1 & 4 \\end{bmatrix} = \\begin{bmatrix} 6 & 0 \\\\ 0 & 6 \\end{bmatrix}$, then $A =$',
        options: [
          '$\\begin{bmatrix} 1 & -2 \\\\ 1 & 4 \\end{bmatrix}$',
          '$\\begin{bmatrix} 1 & 2 \\\\ -1 & 4 \\end{bmatrix}$',
          '$\\begin{bmatrix} 4 & 2 \\\\ -1 & 1 \\end{bmatrix}$',
          '$\\begin{bmatrix} 4 & -1 \\\\ 2 & 1 \\end{bmatrix}$'
        ],
        correctIndex: 2,
        explanation: '$A = 6\\begin{bmatrix} 1 & -2 \\\\ 1 & 4 \\end{bmatrix}^{-1} = 6 \\cdot \\frac{1}{4 - (-2)}\\begin{bmatrix} 4 & 2 \\\\ -1 & 1 \\end{bmatrix} = \\begin{bmatrix} 4 & 2 \\\\ -1 & 1 \\end{bmatrix}$.'
      },
      {
        id: '1-5',
        lessonId: 1,
        number: 5,
        prompt: 'If $A = \\begin{bmatrix} 7 & 3 \\\\ 4 & 2 \\end{bmatrix}$, then $9I_2 - A =$',
        options: ['$A^{-1}$', '$\\frac{A^{-1}}{2}$', '$3A^{-1}$', '$2A^{-1}$'],
        correctIndex: 3,
        explanation: '$|A| = 14 - 12 = 2$, so $A^{-1} = \\frac{1}{2}\\begin{bmatrix} 2 & -3 \\\\ -4 & 7 \\end{bmatrix}$. Now $9I_2 - A = \\begin{bmatrix} 2 & -3 \\\\ -4 & 7 \\end{bmatrix} = 2A^{-1}$.'
      },
      {
        id: '1-6',
        lessonId: 1,
        number: 6,
        prompt: 'If $A = \\begin{bmatrix} 2 & 0 \\\\ 1 & 5 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 4 \\\\ 2 & 0 \\end{bmatrix}$ then $|\\operatorname{adj}(AB)| =$',
        options: ['$-40$', '$-80$', '$-60$', '$-20$'],
        correctIndex: 1,
        explanation: '$|A| = 10$ and $|B| = -8$. For a $2 \\times 2$ matrix, $|\\operatorname{adj}(AB)| = |AB|^{2-1} = |A||B| = 10(-8) = -80$.'
      },
      {
        id: '1-7',
        lessonId: 1,
        number: 7,
        prompt: 'If $P = \\begin{bmatrix} 1 & x & 0 \\\\ 1 & 3 & 0 \\\\ 2 & 4 & -2 \\end{bmatrix}$ is the adjoint of $3 \\times 3$ matrix $A$ and $|A| = 4$, then $x$ is',
        options: ['$15$', '$12$', '$14$', '$11$'],
        correctIndex: 3,
        explanation: '$|P| = |\\operatorname{adj} A| = |A|^{3-1} = 4^2 = 16$. Expanding $|P|$ along column 3 gives $-2(3 - x) = 16 \\implies 3 - x = -8 \\implies x = 11$.'
      },
      {
        id: '1-8',
        lessonId: 1,
        number: 8,
        prompt: 'If $A = \\begin{bmatrix} 3 & 1 & -1 \\\\ 2 & -2 & 0 \\\\ 1 & 2 & -1 \\end{bmatrix}$ and $A^{-1} = \\begin{bmatrix} a_{11} & a_{12} & a_{13} \\\\ a_{21} & a_{22} & a_{23} \\\\ a_{31} & a_{32} & a_{33} \\end{bmatrix}$ then the value of $a_{23}$ is',
        options: ['$0$', '$-2$', '$-3$', '$-1$'],
        correctIndex: 3,
        explanation: '$|A| = 3(2) - 1(-2) - 1(6) = 2$. $a_{23} = \\frac{A_{32}}{|A|} = \\frac{-\\begin{vmatrix} 3 & -1 \\\\ 2 & 0 \\end{vmatrix}}{2} = \\frac{-2}{2} = -1$.'
      },
      {
        id: '1-9',
        lessonId: 1,
        number: 9,
        prompt: 'If $A, B$ and $C$ are invertible matrices of same order, then which one of the following is not true?',
        options: [
          '$\\operatorname{adj} A = |A|A^{-1}$',
          '$\\operatorname{adj}(AB) = (\\operatorname{adj} A)(\\operatorname{adj} B)$',
          '$\\det A^{-1} = (\\det A)^{-1}$',
          '$(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$'
        ],
        correctIndex: 1,
        explanation: 'The reversal law for adjoints states $\\operatorname{adj}(AB) = (\\operatorname{adj} B)(\\operatorname{adj} A)$, not $(\\operatorname{adj} A)(\\operatorname{adj} B)$.'
      },
      {
        id: '1-10',
        lessonId: 1,
        number: 10,
        prompt: 'If $(AB)^{-1} = \\begin{bmatrix} 12 & -17 \\\\ -19 & 27 \\end{bmatrix}$ and $A^{-1} = \\begin{bmatrix} 1 & -1 \\\\ -2 & 3 \\end{bmatrix}$, then $B^{-1} =$',
        options: [
          '$\\begin{bmatrix} 2 & -5 \\\\ -3 & 8 \\end{bmatrix}$',
          '$\\begin{bmatrix} 8 & 5 \\\\ 3 & 2 \\end{bmatrix}$',
          '$\\begin{bmatrix} 3 & 1 \\\\ 2 & 1 \\end{bmatrix}$',
          '$\\begin{bmatrix} 8 & -5 \\\\ -3 & 2 \\end{bmatrix}$'
        ],
        correctIndex: 0,
        explanation: 'Since $(AB)^{-1} = B^{-1}A^{-1}$, we get $B^{-1} = (AB)^{-1}A$. Here $A = (A^{-1})^{-1} = \\begin{bmatrix} 3 & 1 \\\\ 2 & 1 \\end{bmatrix}$, so $B^{-1} = \\begin{bmatrix} 12 & -17 \\\\ -19 & 27 \\end{bmatrix}\\begin{bmatrix} 3 & 1 \\\\ 2 & 1 \\end{bmatrix} = \\begin{bmatrix} 2 & -5 \\\\ -3 & 8 \\end{bmatrix}$.'
      },
      {
        id: '1-11',
        lessonId: 1,
        number: 11,
        prompt: 'If $A^T A^{-1}$ is symmetric, then $A^2 =$',
        options: ['$A^{-1}$', '$(A^T)^2$', '$A^T$', '$(A^{-1})^2$'],
        correctIndex: 1,
        explanation: '$(A^T A^{-1})^T = A^T A^{-1} \\implies (A^T)^{-1} A = A^T A^{-1}$. Pre-multiplying by $A^T$ and post-multiplying by $A$ yields $A^2 = (A^T)^2$.'
      },
      {
        id: '1-12',
        lessonId: 1,
        number: 12,
        prompt: 'If $A$ is a non-singular matrix such that $A^{-1} = \\begin{bmatrix} 5 & 3 \\\\ -2 & -1 \\end{bmatrix}$, then $(A^T)^{-1} =$',
        options: [
          '$\\begin{bmatrix} -5 & 3 \\\\ 2 & 1 \\end{bmatrix}$',
          '$\\begin{bmatrix} 5 & 3 \\\\ -2 & -1 \\end{bmatrix}$',
          '$\\begin{bmatrix} -1 & -3 \\\\ 2 & 5 \\end{bmatrix}$',
          '$\\begin{bmatrix} 5 & -2 \\\\ 3 & -1 \\end{bmatrix}$'
        ],
        correctIndex: 3,
        explanation: 'Using $(A^T)^{-1} = (A^{-1})^T$, taking the transpose of $A^{-1}$ gives $\\begin{bmatrix} 5 & -2 \\\\ 3 & -1 \\end{bmatrix}$.'
      },
      {
        id: '1-13',
        lessonId: 1,
        number: 13,
        prompt: 'If $A = \\begin{bmatrix} \\frac{3}{5} & \\frac{4}{5} \\\\ x & \\frac{3}{5} \\end{bmatrix}$ and $A^T = A^{-1}$, then the value of $x$ is',
        options: ['$-\\frac{4}{5}$', '$-\\frac{3}{5}$', '$\\frac{3}{5}$', '$\\frac{4}{5}$'],
        correctIndex: 0,
        explanation: '$A^T = A^{-1} \\implies AA^T = I_2$. The $(1,2)$ entry gives $\\frac{3}{5}x + \\frac{4}{5}\\cdot\\frac{3}{5} = 0 \\implies x = -\\frac{4}{5}$.'
      },
      {
        id: '1-14',
        lessonId: 1,
        number: 14,
        prompt: 'If $A = \\begin{bmatrix} 1 & \\tan\\frac{\\theta}{2} \\\\ -\\tan\\frac{\\theta}{2} & 1 \\end{bmatrix}$ and $AB = I_2$, then $B =$',
        options: [
          '$(\\cos^2\\frac{\\theta}{2})A$',
          '$(\\cos^2\\frac{\\theta}{2})A^T$',
          '$(\\cos^2\\theta)I$',
          '$(\\sin^2\\frac{\\theta}{2})A$'
        ],
        correctIndex: 1,
        explanation: '$|A| = 1 + \\tan^2\\frac{\\theta}{2} = \\sec^2\\frac{\\theta}{2}$, and $\\operatorname{adj} A = A^T$. Thus $B = A^{-1} = \\frac{1}{|A|}\\operatorname{adj} A = (\\cos^2\\frac{\\theta}{2})A^T$.'
      },
      {
        id: '1-15',
        lessonId: 1,
        number: 15,
        prompt: 'If $A = \\begin{bmatrix} \\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{bmatrix}$ and $A(\\operatorname{adj} A) = \\begin{bmatrix} k & 0 \\\\ 0 & k \\end{bmatrix}$, then $k =$',
        options: ['$0$', '$\\sin\\theta$', '$\\cos\\theta$', '$1$'],
        correctIndex: 3,
        explanation: '$A(\\operatorname{adj} A) = |A|I_2$. Since $|A| = \\cos^2\\theta + \\sin^2\\theta = 1$, we get $k = 1$.'
      },
      {
        id: '1-16',
        lessonId: 1,
        number: 16,
        prompt: 'If $A = \\begin{bmatrix} 2 & 3 \\\\ 5 & -2 \\end{bmatrix}$ be such that $\\lambda A^{-1} = A$, then $\\lambda$ is',
        options: ['$17$', '$14$', '$19$', '$21$'],
        correctIndex: 2,
        explanation: '$A^2 = \\begin{bmatrix} 19 & 0 \\\\ 0 & 19 \\end{bmatrix} = 19I_2 \\implies A = 19A^{-1}$, so $\\lambda = 19$.'
      },
      {
        id: '1-17',
        lessonId: 1,
        number: 17,
        prompt: 'If $\\operatorname{adj} A = \\begin{bmatrix} 2 & 3 \\\\ 4 & -1 \\end{bmatrix}$ and $\\operatorname{adj} B = \\begin{bmatrix} 1 & -2 \\\\ -3 & 1 \\end{bmatrix}$ then $\\operatorname{adj}(AB)$ is',
        options: [
          '$\\begin{bmatrix} -7 & -1 \\\\ 7 & -9 \\end{bmatrix}$',
          '$\\begin{bmatrix} -6 & 5 \\\\ -2 & -10 \\end{bmatrix}$',
          '$\\begin{bmatrix} -7 & 7 \\\\ -1 & -9 \\end{bmatrix}$',
          '$\\begin{bmatrix} -6 & -2 \\\\ 5 & -10 \\end{bmatrix}$'
        ],
        correctIndex: 1,
        explanation: '$\\operatorname{adj}(AB) = (\\operatorname{adj} B)(\\operatorname{adj} A) = \\begin{bmatrix} 1 & -2 \\\\ -3 & 1 \\end{bmatrix}\\begin{bmatrix} 2 & 3 \\\\ 4 & -1 \\end{bmatrix} = \\begin{bmatrix} -6 & 5 \\\\ -2 & -10 \\end{bmatrix}$.'
      },
      {
        id: '1-18',
        lessonId: 1,
        number: 18,
        prompt: 'The rank of the matrix $\\begin{bmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 4 & 6 & 8 \\\\ -1 & -2 & -3 & -4 \\end{bmatrix}$ is',
        options: ['$1$', '$2$', '$4$', '$3$'],
        correctIndex: 0,
        explanation: 'Row 2 is $2R_1$ and Row 3 is $-R_1$. Reducing to echelon form leaves only one non-zero row, so the rank is $1$.'
      },
      {
        id: '1-19',
        lessonId: 1,
        number: 19,
        prompt: 'If $x^a y^b = e^m, x^c y^d = e^n$, $\\Delta_1 = \\begin{vmatrix} m & b \\\\ n & d \\end{vmatrix}$, $\\Delta_2 = \\begin{vmatrix} a & m \\\\ c & n \\end{vmatrix}$, $\\Delta_3 = \\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}$, then the values of $x$ and $y$ are respectively,',
        options: [
          '$e^{(\\Delta_2/\\Delta_1)}, e^{(\\Delta_3/\\Delta_1)}$',
          '$\\log\\left(\\frac{\\Delta_1}{\\Delta_3}\\right), \\log\\left(\\frac{\\Delta_2}{\\Delta_3}\\right)$',
          '$\\log\\left(\\frac{\\Delta_2}{\\Delta_1}\\right), \\log\\left(\\frac{\\Delta_3}{\\Delta_1}\\right)$',
          '$e^{(\\Delta_1/\\Delta_3)}, e^{(\\Delta_2/\\Delta_3)}$'
        ],
        correctIndex: 3,
        explanation: 'Taking natural logarithms gives $a\\ln x + b\\ln y = m$ and $c\\ln x + d\\ln y = n$. By Cramer’s rule, $\\ln x = \\frac{\\Delta_1}{\\Delta_3}$ and $\\ln y = \\frac{\\Delta_2}{\\Delta_3}$, so $x = e^{\\Delta_1/\\Delta_3}$ and $y = e^{\\Delta_2/\\Delta_3}$.'
      },
      {
        id: '1-20',
        lessonId: 1,
        number: 20,
        prompt: 'Which of the following is/are correct? (i) Adjoint of a symmetric matrix is also a symmetric matrix. (ii) Adjoint of a diagonal matrix is also a diagonal matrix. (iii) If $A$ is a square matrix of order $n$ and $\\lambda$ is a scalar, then $\\operatorname{adj}(\\lambda A) = \\lambda^n\\operatorname{adj}(A)$. (iv) $A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I$',
        options: ['Only (i)', '(ii) and (iii)', '(iii) and (iv)', '(i), (ii) and (iv)'],
        correctIndex: 3,
        explanation: 'Statements (i), (ii), and (iv) are true. Statement (iii) is false because $\\operatorname{adj}(\\lambda A) = \\lambda^{n-1}\\operatorname{adj}(A)$.'
      },
      {
        id: '1-21',
        lessonId: 1,
        number: 21,
        prompt: 'If $\\rho(A) = \\rho([A|B])$, then the system $AX = B$ of linear equations is',
        options: [
          'Consistent and has a unique solution',
          'consistent',
          'Consistent and has infinitely many solution',
          'inconsistent'
        ],
        correctIndex: 1,
        explanation: 'By the Rouché–Capelli theorem, $\\rho(A) = \\rho([A|B])$ guarantees the system is consistent (either unique or infinitely many solutions).'
      },
      {
        id: '1-22',
        lessonId: 1,
        number: 22,
        prompt: 'If $0 \\le \\theta \\le \\pi$ and the system of equations $x + (\\sin\\theta)y - (\\cos\\theta)z = 0$, $(\\cos\\theta)x - y + z = 0$, $(\\sin\\theta)x + y - z = 0$ has a non-trivial solution then $\\theta$ is',
        options: ['$\\frac{2\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{6}$', '$\\frac{\\pi}{4}$'],
        correctIndex: 3,
        explanation: 'Setting the coefficient determinant to zero gives $\\sin^2\\theta - \\cos^2\\theta = 0 \\implies \\cos 2\\theta = 0$, yielding $\\theta = \\frac{\\pi}{4}$ (standard textbook key; $\\frac{3\\pi}{4}$ also satisfies $\\cos 2\\theta = 0$).'
      },
      {
        id: '1-23',
        lessonId: 1,
        number: 23,
        prompt: 'The augmented matrix of a system of linear equations is $\\begin{bmatrix} 1 & 2 & 7 & 3 \\\\ 0 & 1 & 4 & 6 \\\\ 0 & 0 & \\lambda - 7 & \\mu + 5 \\end{bmatrix}$. The system has infinitely many solutions if',
        options: [
          '$\\lambda = 7, \\mu \\neq -5$',
          '$\\lambda = -7, \\mu = 5$',
          '$\\lambda \\neq 7, \\mu \\neq -5$',
          '$\\lambda = 7, \\mu = -5$'
        ],
        correctIndex: 3,
        explanation: 'For infinitely many solutions, $\\rho(A) = \\rho([A|B]) < 3$, requiring the last row to be all zeros: $\\lambda - 7 = 0 \\implies \\lambda = 7$ and $\\mu + 5 = 0 \\implies \\mu = -5$.'
      },
      {
        id: '1-24',
        lessonId: 1,
        number: 24,
        prompt: 'Let $A = \\begin{bmatrix} 2 & -1 & 1 \\\\ -1 & 2 & -1 \\\\ 1 & -1 & 2 \\end{bmatrix}$ and $4B = \\begin{bmatrix} 3 & 1 & -1 \\\\ 1 & 3 & x \\\\ -1 & 1 & 3 \\end{bmatrix}$. If $B$ is the inverse of $A$, then the value of $x$ is',
        options: ['$2$', '$4$', '$3$', '$1$'],
        correctIndex: 3,
        explanation: 'Since $A(4B) = 4I_3$, the $(2,3)$ entry of $A(4B)$ is $(-1)(-1) + 2(x) + (-1)(3) = 0 \\implies 2x - 2 = 0 \\implies x = 1$.'
      },
      {
        id: '1-25',
        lessonId: 1,
        number: 25,
        prompt: 'If $A = \\begin{bmatrix} 3 & -3 & 4 \\\\ 2 & -3 & 4 \\\\ 0 & -1 & 1 \\end{bmatrix}$, then $\\operatorname{adj}(\\operatorname{adj} A)$ is',
        options: [
          '$\\begin{bmatrix} 3 & -3 & 4 \\\\ 2 & -3 & 4 \\\\ 0 & -1 & 1 \\end{bmatrix}$',
          '$\\begin{bmatrix} 6 & -6 & 8 \\\\ 4 & -6 & 8 \\\\ 0 & -2 & 2 \\end{bmatrix}$',
          '$\\begin{bmatrix} -3 & 3 & -4 \\\\ -2 & 3 & -4 \\\\ 0 & 1 & -1 \\end{bmatrix}$',
          '$\\begin{bmatrix} 3 & -3 & 4 \\\\ 0 & -1 & 1 \\\\ 2 & -3 & 4 \\end{bmatrix}$'
        ],
        correctIndex: 0,
        explanation: '$\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2}A$. Here $n = 3$ and $|A| = 3(1) + 3(2) + 4(-2) = 1$, so $\\operatorname{adj}(\\operatorname{adj} A) = A$.'
      }
    ]
  },
  {
    id: 2,
    volume: 1,
    title: 'Complex Numbers',
    shortTitle: 'Complex Numbers',
    summary: 'Powers of i, Argand diagram, modulus, conjugate, principal argument, and cube roots of unity.',
    questionCount: 25,
    questions: [
      {
        id: '2-1',
        lessonId: 2,
        number: 1,
        prompt: '$i^n + i^{n+1} + i^{n+2} + i^{n+3}$ is',
        options: ['$0$', '$1$', '$-1$', '$i$'],
        correctIndex: 0,
        explanation: '$i^n(1 + i + i^2 + i^3) = i^n(1 + i - 1 - i) = 0$.'
      },
      {
        id: '2-2',
        lessonId: 2,
        number: 2,
        prompt: 'The value of $\\sum_{n=1}^{13}(i^n + i^{n-1})$ is',
        options: ['$1+i$', '$i$', '$1$', '$0$'],
        correctIndex: 0,
        explanation: 'Sums of any 4 consecutive powers of $i$ vanish. $\\sum_{n=1}^{13} i^n = i^{13} = i$ and $\\sum_{n=1}^{13} i^{n-1} = i^0 = 1$, giving $1 + i$.'
      },
      {
        id: '2-3',
        lessonId: 2,
        number: 3,
        prompt: 'The area of the triangle formed by the complex numbers $z, iz$, and $z + iz$ in the Argand’s diagram is',
        options: ['$\\frac{1}{2}|z|^2$', '$|z|^2$', '$\\frac{3}{2}|z|^2$', '$2|z|^2$'],
        correctIndex: 0,
        explanation: 'The vectors $z$ and $iz$ are perpendicular with equal length $|z|$. Thus the right triangle has area $\\frac{1}{2}|z||iz| = \\frac{1}{2}|z|^2$.'
      },
      {
        id: '2-4',
        lessonId: 2,
        number: 4,
        prompt: 'The conjugate of a complex number is $\\frac{1}{i-2}$. Then, the complex number is',
        options: ['$\\frac{1}{i+2}$', '$\\frac{-1}{i+2}$', '$\\frac{-1}{i-2}$', '$\\frac{1}{i-2}$'],
        correctIndex: 1,
        explanation: '$z = \\overline{\\left(\\frac{1}{i-2}\\right)} = \\frac{1}{-i-2} = \\frac{-1}{i+2}$.'
      },
      {
        id: '2-5',
        lessonId: 2,
        number: 5,
        prompt: 'If $z = \\frac{(\\sqrt{3}+i)^3(3i+4)^2}{(8+6i)^2}$, then $|z|$ is equal to',
        options: ['$0$', '$1$', '$2$', '$3$'],
        correctIndex: 2,
        explanation: '$|z| = \\frac{|\\sqrt{3}+i|^3 |3i+4|^2}{|8+6i|^2} = \\frac{2^3 \\cdot 5^2}{10^2} = \\frac{200}{100} = 2$.'
      },
      {
        id: '2-6',
        lessonId: 2,
        number: 6,
        prompt: 'If $z$ is a non zero complex number, such that $2iz^2 = \\bar{z}$ then $|z|$ is',
        options: ['$\\frac{1}{2}$', '$1$', '$2$', '$3$'],
        correctIndex: 0,
        explanation: 'Taking modulus on both sides: $|2i||z|^2 = |\\bar{z}| \\implies 2|z|^2 = |z|$. Since $z \\neq 0$, $|z| = \\frac{1}{2}$.'
      },
      {
        id: '2-7',
        lessonId: 2,
        number: 7,
        prompt: 'If $|z - 2 + i| \\le 2$, then the greatest value of $|z|$ is',
        options: ['$\\sqrt{3}-2$', '$\\sqrt{3}+2$', '$\\sqrt{5}-2$', '$\\sqrt{5}+2$'],
        correctIndex: 3,
        explanation: 'By triangle inequality, $|z| \\le |z - (2-i)| + |2-i| \\le 2 + \\sqrt{2^2+(-1)^2} = \\sqrt{5} + 2$.'
      },
      {
        id: '2-8',
        lessonId: 2,
        number: 8,
        prompt: 'If $\\left|z - \\frac{3}{z}\\right| = 2$, then the least value of $|z|$ is',
        options: ['$1$', '$2$', '$3$', '$5$'],
        correctIndex: 0,
        explanation: '$\\left||z| - \\frac{3}{|z|}\\right| \\le 2$. Let $r = |z| > 0$. Testing $\\frac{3}{r} - r \\le 2$ gives $r^2 + 2r - 3 \\ge 0 \\implies r \\ge 1$.'
      },
      {
        id: '2-9',
        lessonId: 2,
        number: 9,
        prompt: 'If $|z| = 1$, then the value of $\\frac{1+z}{1+\\bar{z}}$ is',
        options: ['$z$', '$\\bar{z}$', '$\\frac{1}{z}$', '$1$'],
        correctIndex: 0,
        explanation: '$|z| = 1 \\implies z\\bar{z} = 1 \\implies \\bar{z} = \\frac{1}{z}$. Thus $\\frac{1+z}{1+1/z} = z$.'
      },
      {
        id: '2-10',
        lessonId: 2,
        number: 10,
        prompt: 'The solution of the equation $|z| - z = 1 + 2i$ is',
        options: ['$\\frac{3}{2} - 2i$', '$-\\frac{3}{2} + 2i$', '$2 - \\frac{3}{2}i$', '$2 + \\frac{3}{2}i$'],
        correctIndex: 0,
        explanation: 'Let $z = x+iy$. Then $\\sqrt{x^2+y^2} - x - iy = 1 + 2i \\implies y = -2$ and $\\sqrt{x^2+4} = x+1 \\implies x^2+4 = x^2+2x+1 \\implies x = \\frac{3}{2}$.'
      },
      {
        id: '2-11',
        lessonId: 2,
        number: 11,
        prompt: 'If $|z_1| = 1, |z_2| = 2, |z_3| = 3$ and $|9z_1z_2 + 4z_1z_3 + z_2z_3| = 12$, then the value of $|z_1 + z_2 + z_3|$ is',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 1,
        explanation: 'Using $|z_1|^2=1, |z_2|^2=4, |z_3|^2=9$, we write $9z_1z_2 + 4z_1z_3 + z_2z_3 = z_1z_2z_3(\\bar{z}_3 + \\bar{z}_2 + \\bar{z}_1)$. Taking modulus gives $6|z_1+z_2+z_3| = 12 \\implies |z_1+z_2+z_3| = 2$.'
      },
      {
        id: '2-12',
        lessonId: 2,
        number: 12,
        prompt: 'If $z$ is a complex number such that $z \\in \\mathbb{C} \\setminus \\mathbb{R}$ and $z + \\frac{1}{z} \\in \\mathbb{R}$, then $|z|$ is',
        options: ['$0$', '$1$', '$2$', '$3$'],
        correctIndex: 1,
        explanation: '$z + \\frac{1}{z} = \\bar{z} + \\frac{1}{\\bar{z}} \\implies (z - \\bar{z})\\left(1 - \\frac{1}{|z|^2}\\right) = 0$. Since $z \\notin \\mathbb{R}$, $|z| = 1$.'
      },
      {
        id: '2-13',
        lessonId: 2,
        number: 13,
        prompt: '$z_1, z_2$ and $z_3$ are complex numbers such that $z_1 + z_2 + z_3 = 0$ and $|z_1| = |z_2| = |z_3| = 1$ then $z_1^2 + z_2^2 + z_3^2$ is',
        options: ['$3$', '$2$', '$1$', '$0$'],
        correctIndex: 3,
        explanation: 'Since $\\bar{z}_k = \\frac{1}{z_k}$, $\\sum \\frac{1}{z_k} = 0 \\implies z_1z_2 + z_2z_3 + z_3z_1 = 0$. Therefore $z_1^2+z_2^2+z_3^2 = (z_1+z_2+z_3)^2 - 2(z_1z_2+z_2z_3+z_3z_1) = 0$.'
      },
      {
        id: '2-14',
        lessonId: 2,
        number: 14,
        prompt: 'If $\\frac{z-1}{z+1}$ is purely imaginary, then $|z|$ is',
        options: ['$\\frac{1}{2}$', '$1$', '$2$', '$3$'],
        correctIndex: 1,
        explanation: '$\\frac{z-1}{z+1} + \\overline{\\left(\\frac{z-1}{z+1}\\right)} = 0 \\implies |z|^2 - 1 = 0 \\implies |z| = 1$.'
      },
      {
        id: '2-15',
        lessonId: 2,
        number: 15,
        prompt: 'If $z = x + iy$ is a complex number such that $|z + 2| = |z - 2|$, then the locus of $z$ is',
        options: ['real axis', 'imaginary axis', 'ellipse', 'circle'],
        correctIndex: 1,
        explanation: '$(x+2)^2 + y^2 = (x-2)^2 + y^2 \\implies 8x = 0 \\implies x = 0$, which is the imaginary axis.'
      },
      {
        id: '2-16',
        lessonId: 2,
        number: 16,
        prompt: 'The principal argument of $\\frac{3}{-1+i}$ is',
        options: ['$-\\frac{5\\pi}{6}$', '$-\\frac{2\\pi}{3}$', '$-\\frac{3\\pi}{4}$', '$-\\frac{\\pi}{2}$'],
        correctIndex: 2,
        explanation: '$\\frac{3}{-1+i} = \\frac{-3-3i}{2}$ lies in the third quadrant with $\\alpha = \\tan^{-1}(1) = \\frac{\\pi}{4}$, so $\\theta = -\\pi + \\frac{\\pi}{4} = -\\frac{3\\pi}{4}$.'
      },
      {
        id: '2-17',
        lessonId: 2,
        number: 17,
        prompt: 'The principal argument of $(\\sin 40^\\circ + i\\cos 40^\\circ)^5$ is',
        options: ['$-110^\\circ$', '$-70^\\circ$', '$70^\\circ$', '$110^\\circ$'],
        correctIndex: 0,
        explanation: '$\\sin 40^\\circ + i\\cos 40^\\circ = \\cos 50^\\circ + i\\sin 50^\\circ$. Raising to power 5 gives angle $250^\\circ$, whose principal value in $(-180^\\circ, 180^\\circ]$ is $250^\\circ - 360^\\circ = -110^\\circ$.'
      },
      {
        id: '2-18',
        lessonId: 2,
        number: 18,
        prompt: 'If $(1+i)(1+2i)(1+3i)\\cdots(1+ni) = x+iy$, then $2 \\cdot 5 \\cdot 10 \\cdots (1+n^2)$ is',
        options: ['$1$', '$i$', '$x^2+y^2$', '$1+n^2$'],
        correctIndex: 2,
        explanation: 'Taking the square of the modulus on both sides gives $(1+1)(1+4)(1+9)\\cdots(1+n^2) = x^2 + y^2$.'
      },
      {
        id: '2-19',
        lessonId: 2,
        number: 19,
        prompt: 'If $\\omega \\neq 1$ is a cubic root of unity and $(1+\\omega)^7 = A + B\\omega$, then $(A, B)$ equals',
        options: ['$(1, 0)$', '$(-1, 1)$', '$(0, 1)$', '$(1, 1)$'],
        correctIndex: 3,
        explanation: '$(1+\\omega)^7 = (-\\omega^2)^7 = -\\omega^{14} = -\\omega^2 = 1 + \\omega$, so $(A, B) = (1, 1)$.'
      },
      {
        id: '2-20',
        lessonId: 2,
        number: 20,
        prompt: 'The principal argument of the complex number $\\frac{(1+i\\sqrt{3})^2}{4i(1-i\\sqrt{3})}$ is',
        options: ['$\\frac{2\\pi}{3}$', '$\\frac{\\pi}{6}$', '$\\frac{5\\pi}{6}$', '$\\frac{\\pi}{2}$'],
        correctIndex: 3,
        explanation: '$\\operatorname{Arg}(1+i\\sqrt{3})^2 = \\frac{2\\pi}{3}$ and $\\operatorname{Arg}(4i(1-i\\sqrt{3})) = \\frac{\\pi}{2} - \\frac{\\pi}{3} = \\frac{\\pi}{6}$. Subtracting gives $\\frac{2\\pi}{3} - \\frac{\\pi}{6} = \\frac{\\pi}{2}$.'
      },
      {
        id: '2-21',
        lessonId: 2,
        number: 21,
        prompt: 'If $\\alpha$ and $\\beta$ are the roots of $x^2 + x + 1 = 0$, then $\\alpha^{2020} + \\beta^{2020}$ is',
        options: ['$-2$', '$-1$', '$1$', '$2$'],
        correctIndex: 1,
        explanation: 'The roots are $\\omega$ and $\\omega^2$. Since $2020 \\equiv 1 \\pmod{3}$, $\\omega^{2020} + \\omega^{4040} = \\omega + \\omega^2 = -1$.'
      },
      {
        id: '2-22',
        lessonId: 2,
        number: 22,
        prompt: 'The product of all four values of $\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)^{\\frac{3}{4}}$ is',
        options: ['$-2$', '$-1$', '$1$', '$2$'],
        correctIndex: 2,
        explanation: 'The four values are the 4th roots of $(\\operatorname{cis}\\frac{\\pi}{3})^3 = -1$, satisfying $w^4 + 1 = 0$. Their product is $(-1)^4(1) = 1$.'
      },
      {
        id: '2-23',
        lessonId: 2,
        number: 23,
        prompt: 'If $\\omega \\neq 1$ is a cubic root of unity and $\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & -\\omega^2-1 & \\omega^2 \\\\ 1 & \\omega^2 & \\omega^7 \\end{vmatrix} = 3k$ then $k$ is equal to',
        options: ['$1$', '$-1$', '$\\sqrt{3}i$', '$-\\sqrt{3}i$'],
        correctIndex: 3,
        explanation: 'Using $-\\omega^2-1 = \\omega$ and $\\omega^7 = \\omega$, expanding gives $3(\\omega^2 - \\omega) = 3(-i\\sqrt{3})$, so $k = -\\sqrt{3}i$.'
      },
      {
        id: '2-24',
        lessonId: 2,
        number: 24,
        prompt: 'The value of $\\left(\\frac{1+\\sqrt{3}i}{1-\\sqrt{3}i}\\right)^{10}$ is',
        options: [
          '$\\operatorname{cis}\\frac{2\\pi}{3}$',
          '$\\operatorname{cis}\\frac{4\\pi}{3}$',
          '$-\\operatorname{cis}\\frac{2\\pi}{3}$',
          '$-\\operatorname{cis}\\frac{4\\pi}{3}$'
        ],
        correctIndex: 0,
        explanation: '$\\frac{1+\\sqrt{3}i}{1-\\sqrt{3}i} = \\operatorname{cis}\\frac{2\\pi}{3}$. Raising to the 10th power gives $\\operatorname{cis}\\frac{20\\pi}{3} = \\operatorname{cis}\\frac{2\\pi}{3}$.'
      },
      {
        id: '2-25',
        lessonId: 2,
        number: 25,
        prompt: 'If $\\omega = \\operatorname{cis}\\frac{2\\pi}{3}$, then the number of distinct roots of $\\begin{vmatrix} z+1 & \\omega & \\omega^2 \\\\ \\omega & z+\\omega^2 & 1 \\\\ \\omega^2 & 1 & z+\\omega \\end{vmatrix} = 0$ is',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 0,
        explanation: 'Adding all columns into column 1 yields $z(z^2) = z^3 = 0$, giving $z = 0$ as the only distinct root ($1$ distinct root).'
      }
    ]
  },
  {
    id: 3,
    volume: 1,
    title: 'Theory of Equations',
    shortTitle: 'Theory of Equations',
    summary: 'Polynomial roots, Vieta’s formulas, rational root theorem, and Descartes’ rule of signs.',
    questionCount: 10,
    questions: [
      {
        id: '3-1',
        lessonId: 3,
        number: 1,
        prompt: 'A zero of $x^3 + 64$ is',
        options: ['$0$', '$4$', '$4i$', '$-4$'],
        correctIndex: 3,
        explanation: '$(-4)^3 + 64 = -64 + 64 = 0$, so $-4$ is a zero.'
      },
      {
        id: '3-2',
        lessonId: 3,
        number: 2,
        prompt: 'If $f$ and $g$ are polynomials of degrees $m$ and $n$ respectively, and if $h(x) = (f \\circ g)(x)$, then the degree of $h$ is',
        options: ['$mn$', '$m+n$', '$m^n$', '$n^m$'],
        correctIndex: 0,
        explanation: 'Substituting a degree-$n$ polynomial into a degree-$m$ polynomial produces a highest power of $(x^n)^m = x^{mn}$.'
      },
      {
        id: '3-3',
        lessonId: 3,
        number: 3,
        prompt: 'A polynomial equation in $x$ of degree $n$ always has',
        options: ['$n$ distinct roots', '$n$ real roots', '$n$ complex roots', 'at most one root'],
        correctIndex: 2,
        explanation: 'By the Fundamental Theorem of Algebra, every polynomial equation of degree $n$ has exactly $n$ complex roots (counting multiplicity).'
      },
      {
        id: '3-4',
        lessonId: 3,
        number: 4,
        prompt: 'If $\\alpha, \\beta$ and $\\gamma$ are the zeros of $x^3 + px^2 + qx + r$, then $\\sum \\frac{1}{\\alpha}$ is',
        options: ['$-\\frac{q}{r}$', '$-\\frac{p}{r}$', '$\\frac{q}{r}$', '$-\\frac{q}{p}$'],
        correctIndex: 0,
        explanation: '$\\sum \\frac{1}{\\alpha} = \\frac{\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha}{\\alpha\\beta\\gamma} = \\frac{q}{-r} = -\\frac{q}{r}$.'
      },
      {
        id: '3-5',
        lessonId: 3,
        number: 5,
        prompt: 'According to the rational root theorem, which number is not possible rational zero of $4x^7 + 2x^4 - 10x^3 - 5$?',
        options: ['$-1$', '$\\frac{5}{4}$', '$\\frac{4}{5}$', '$5$'],
        correctIndex: 2,
        explanation: 'Any rational root $p/q$ must have $p \\mid 5$ and $q \\mid 4$. Since $4$ does not divide $5$, $\\frac{4}{5}$ is not possible.'
      },
      {
        id: '3-6',
        lessonId: 3,
        number: 6,
        prompt: 'The polynomial $x^3 - kx^2 + 9x$ has three real zeros if and only if, $k$ satisfies',
        options: ['$|k| \\le 6$', '$k = 0$', '$|k| > 6$', '$|k| \\ge 6$'],
        correctIndex: 3,
        explanation: '$x(x^2 - kx + 9) = 0$ has $x = 0$ as one real root. The quadratic has real roots iff $\\Delta = k^2 - 36 \\ge 0 \\implies |k| \\ge 6$.'
      },
      {
        id: '3-7',
        lessonId: 3,
        number: 7,
        prompt: 'The number of real numbers in $[0, 2\\pi]$ satisfying $\\sin^4 x - 2\\sin^2 x + 1 = 0$ is',
        options: ['$2$', '$4$', '$1$', '$\\infty$'],
        correctIndex: 0,
        explanation: '$(\\sin^2 x - 1)^2 = 0 \\implies \\sin x = \\pm 1$. In $[0, 2\\pi]$, the solutions are $x = \\frac{\\pi}{2}$ and $x = \\frac{3\\pi}{2}$ ($2$ solutions).'
      },
      {
        id: '3-8',
        lessonId: 3,
        number: 8,
        prompt: 'If $x^3 + 12x^2 + 10ax + 1999$ definitely has a positive zero, if and only if',
        options: ['$a \\ge 0$', '$a > 0$', '$a < 0$', '$a \\le 0$'],
        correctIndex: 2,
        explanation: 'For a positive zero to exist by Descartes’ rule of signs, there must be a sign change in $P(x)$, which occurs when $a < 0$.'
      },
      {
        id: '3-9',
        lessonId: 3,
        number: 9,
        prompt: 'The polynomial $x^3 + 2x + 3$ has',
        options: [
          'one negative and two imaginary zeros',
          'one positive and two imaginary zeros',
          'three real zeros',
          'no zeros'
        ],
        correctIndex: 0,
        explanation: '$P(x)$ has no sign changes (no positive roots), while $P(-x) = -x^3 - 2x + 3$ has 1 sign change (1 negative root), leaving 2 imaginary roots.'
      },
      {
        id: '3-10',
        lessonId: 3,
        number: 10,
        prompt: 'The number of positive zeros of the polynomial $\\sum_{r=0}^n \\binom{n}{r}(-1)^r x^r$ is',
        options: ['$0$', '$n$', '$< n$', '$r$'],
        correctIndex: 1,
        explanation: '$\\sum_{r=0}^n \\binom{n}{r}(-1)^r x^r = (1 - x)^n$, which has $n$ positive zeros (each equal to $1$, counted with multiplicity).'
      }
    ]
  },
  {
    id: 4,
    volume: 1,
    title: 'Inverse Trigonometric Functions',
    shortTitle: 'Inverse Trig Functions',
    summary: 'Principal domains, ranges, inverse identities, and trigonometric equations.',
    questionCount: 20,
    questions: [
      {
        id: '4-1',
        lessonId: 4,
        number: 1,
        prompt: 'The value of $\\sin^{-1}(\\cos x), 0 \\le x \\le \\pi$ is',
        options: ['$\\pi - x$', '$x - \\frac{\\pi}{2}$', '$\\frac{\\pi}{2} - x$', '$x - \\pi$'],
        correctIndex: 2,
        explanation: 'Since $0 \\le x \\le \\pi$, $-\\frac{\\pi}{2} \\le \\frac{\\pi}{2} - x \\le \\frac{\\pi}{2}$, so $\\sin^{-1}(\\sin(\\frac{\\pi}{2} - x)) = \\frac{\\pi}{2} - x$.'
      },
      {
        id: '4-2',
        lessonId: 4,
        number: 2,
        prompt: 'If $\\sin^{-1} x + \\sin^{-1} y = \\frac{2\\pi}{3}$; Then $\\cos^{-1} x + \\cos^{-1} y$ is equal to',
        options: ['$\\frac{2\\pi}{3}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{6}$', '$\\pi$'],
        correctIndex: 1,
        explanation: '$\\cos^{-1} x + \\cos^{-1} y = \\left(\\frac{\\pi}{2} - \\sin^{-1} x\\right) + \\left(\\frac{\\pi}{2} - \\sin^{-1} y\\right) = \\pi - \\frac{2\\pi}{3} = \\frac{\\pi}{3}$.'
      },
      {
        id: '4-3',
        lessonId: 4,
        number: 3,
        prompt: '$\\sin^{-1}\\frac{3}{5} - \\cos^{-1}\\frac{12}{13} + \\sec^{-1}\\frac{5}{3} - \\operatorname{cosec}^{-1}\\frac{13}{12}$ is equal to',
        options: ['$2\\pi$', '$\\pi$', '$0$', '$\\tan^{-1}\\frac{12}{65}$'],
        correctIndex: 2,
        explanation: 'Grouping complementary pairs: $(\\sin^{-1}\\frac{3}{5} + \\cos^{-1}\\frac{3}{5}) - (\\cos^{-1}\\frac{12}{13} + \\sin^{-1}\\frac{12}{13}) = \\frac{\\pi}{2} - \\frac{\\pi}{2} = 0$.'
      },
      {
        id: '4-4',
        lessonId: 4,
        number: 4,
        prompt: 'If $\\sin^{-1} x = 2\\sin^{-1} a$ has a solution, then',
        options: [
          '$|a| \\le \\frac{1}{\\sqrt{2}}$',
          '$|a| \\ge \\frac{1}{\\sqrt{2}}$',
          '$|a| < \\frac{1}{\\sqrt{2}}$',
          '$|a| > \\frac{1}{\\sqrt{2}}$'
        ],
        correctIndex: 0,
        explanation: 'Since $-\\frac{\\pi}{2} \\le \\sin^{-1} x \\le \\frac{\\pi}{2}$, we need $-\\frac{\\pi}{4} \\le \\sin^{-1} a \\le \\frac{\\pi}{4} \\implies |a| \\le \\frac{1}{\\sqrt{2}}$.'
      },
      {
        id: '4-5',
        lessonId: 4,
        number: 5,
        prompt: '$\\sin^{-1}(\\cos x) = \\frac{\\pi}{2} - x$ is valid for',
        options: [
          '$-\\pi \\le x \\le 0$',
          '$0 \\le x \\le \\pi$',
          '$-\\frac{\\pi}{2} \\le x \\le \\frac{\\pi}{2}$',
          '$-\\frac{\\pi}{4} \\le x \\le \\frac{3\\pi}{4}$'
        ],
        correctIndex: 1,
        explanation: 'The principal value range of $\\sin^{-1}$ requires $-\\frac{\\pi}{2} \\le \\frac{\\pi}{2} - x \\le \\frac{\\pi}{2} \\implies 0 \\le x \\le \\pi$.'
      },
      {
        id: '4-6',
        lessonId: 4,
        number: 6,
        prompt: 'If $\\sin^{-1} x + \\sin^{-1} y + \\sin^{-1} z = \\frac{3\\pi}{2}$, the value of $x^{2017} + y^{2018} + z^{2019} - \\frac{9}{x^{101}+y^{101}+z^{101}}$ is',
        options: ['$0$', '$1$', '$2$', '$3$'],
        correctIndex: 0,
        explanation: 'The maximum value of each $\\sin^{-1}$ term is $\\frac{\\pi}{2}$, so $x = y = z = 1$. Substituting gives $1 + 1 + 1 - \\frac{9}{3} = 0$.'
      },
      {
        id: '4-7',
        lessonId: 4,
        number: 7,
        prompt: 'If $\\cot^{-1} x = \\frac{2\\pi}{5}$ for some $x \\in \\mathbb{R}$, the value of $\\tan^{-1} x$ is',
        options: ['$-\\frac{\\pi}{10}$', '$\\frac{\\pi}{5}$', '$\\frac{\\pi}{10}$', '$-\\frac{\\pi}{5}$'],
        correctIndex: 2,
        explanation: '$\\tan^{-1} x + \\cot^{-1} x = \\frac{\\pi}{2} \\implies \\tan^{-1} x = \\frac{\\pi}{2} - \\frac{2\\pi}{5} = \\frac{\\pi}{10}$.'
      },
      {
        id: '4-8',
        lessonId: 4,
        number: 8,
        prompt: 'The domain of the function defined by $f(x) = \\sin^{-1}\\sqrt{x-1}$ is',
        options: ['$[1, 2]$', '$[-1, 1]$', '$[0, 1]$', '$[-1, 0]$'],
        correctIndex: 0,
        explanation: 'We need $0 \\le \\sqrt{x-1} \\le 1 \\implies 0 \\le x - 1 \\le 1 \\implies 1 \\le x \\le 2$.'
      },
      {
        id: '4-9',
        lessonId: 4,
        number: 9,
        prompt: 'If $x = \\frac{1}{5}$, the value of $\\cos(\\cos^{-1} x + 2\\sin^{-1} x)$ is',
        options: ['$-\\sqrt{\\frac{24}{25}}$', '$\\sqrt{\\frac{24}{25}}$', '$\\frac{1}{5}$', '$-\\frac{1}{5}$'],
        correctIndex: 3,
        explanation: '$\\cos\\left(\\frac{\\pi}{2} + \\sin^{-1} x\\right) = -\\sin(\\sin^{-1} x) = -x = -\\frac{1}{5}$.'
      },
      {
        id: '4-10',
        lessonId: 4,
        number: 10,
        prompt: '$\\tan^{-1}\\left(\\frac{1}{4}\\right) + \\tan^{-1}\\left(\\frac{2}{9}\\right)$ is equal to',
        options: [
          '$\\frac{1}{2}\\cos^{-1}\\left(\\frac{3}{5}\\right)$',
          '$\\frac{1}{2}\\sin^{-1}\\left(\\frac{3}{5}\\right)$',
          '$\\frac{1}{2}\\tan^{-1}\\left(\\frac{3}{5}\\right)$',
          '$\\tan^1\\left(\\frac{1}{2}\\right)$'
        ],
        correctIndex: 0,
        explanation: '$\\tan^{-1}\\left(\\frac{1/4+2/9}{1-2/36}\\right) = \\tan^{-1}\\left(\\frac{1}{2}\\right) = \\frac{1}{2}\\cos^{-1}\\left(\\frac{1-(1/2)^2}{1+(1/2)^2}\\right) = \\frac{1}{2}\\cos^{-1}\\left(\\frac{3}{5}\\right)$.'
      },
      {
        id: '4-11',
        lessonId: 4,
        number: 11,
        prompt: 'If the function $f(x) = \\sin^{-1}(x^2 - 3)$, then $x$ belongs to',
        options: ['$[-1, 1]$', '$[\\sqrt{2}, 2]$', '$[-2, -\\sqrt{2}] \\cup [\\sqrt{2}, 2]$', '$[-2, -\\sqrt{2}]$'],
        correctIndex: 2,
        explanation: '$-1 \\le x^2 - 3 \\le 1 \\implies 2 \\le x^2 \\le 4 \\implies x \\in [-2, -\\sqrt{2}] \\cup [\\sqrt{2}, 2]$.'
      },
      {
        id: '4-12',
        lessonId: 4,
        number: 12,
        prompt: 'If $\\cot^{-1} 2$ and $\\cot^{-1} 3$ are two angles of a triangle, then the third angle is',
        options: ['$\\frac{\\pi}{4}$', '$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{3}$'],
        correctIndex: 1,
        explanation: '$\\tan^{-1}\\frac{1}{2} + \\tan^{-1}\\frac{1}{3} = \\tan^{-1}(1) = \\frac{\\pi}{4}$. Thus the third angle is $\\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$.'
      },
      {
        id: '4-13',
        lessonId: 4,
        number: 13,
        prompt: '$\\sin^{-1}\\left(\\tan\\frac{\\pi}{4}\\right) - \\sin^{-1}\\left(\\sqrt{\\frac{3}{x}}\\right) = \\frac{\\pi}{6}$, then $x$ is a root of the equation',
        options: ['$x^2 - x - 6 = 0$', '$x^2 - x - 12 = 0$', '$x^2 + x - 12 = 0$', '$x^2 + x - 6 = 0$'],
        correctIndex: 1,
        explanation: '$\\frac{\\pi}{2} - \\sin^{-1}\\sqrt{\\frac{3}{x}} = \\frac{\\pi}{6} \\implies \\sqrt{\\frac{3}{x}} = \\frac{\\sqrt{3}}{2} \\implies x = 4$, which satisfies $x^2 - x - 12 = 0$.'
      },
      {
        id: '4-14',
        lessonId: 4,
        number: 14,
        prompt: '$\\sin^{-1}(2\\cos^2 x - 1) + \\cos^{-1}(1 - 2\\sin^2 x) =$',
        options: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{6}$'],
        correctIndex: 0,
        explanation: 'Both arguments equal $\\cos 2x$, so $\\sin^{-1}(\\cos 2x) + \\cos^{-1}(\\cos 2x) = \\frac{\\pi}{2}$.'
      },
      {
        id: '4-15',
        lessonId: 4,
        number: 15,
        prompt: 'If $\\cot^{-1}(\\sqrt{\\sin\\alpha}) + \\tan^{-1}(\\sqrt{\\sin\\alpha}) = u$, then $\\cos 2u$ is equal to',
        options: ['$\\tan^2\\alpha$', '$0$', '$-1$', '$\\tan 2\\alpha$'],
        correctIndex: 2,
        explanation: 'Since $\\cot^{-1} t + \\tan^{-1} t = \\frac{\\pi}{2}$, $u = \\frac{\\pi}{2}$, so $\\cos 2u = \\cos\\pi = -1$.'
      },
      {
        id: '4-16',
        lessonId: 4,
        number: 16,
        prompt: 'If $|x| \\le 1$, then $2\\tan^{-1} x - \\sin^{-1}\\frac{2x}{1+x^2}$ is equal to',
        options: ['$\\tan^{-1} x$', '$\\sin^{-1} x$', '$0$', '$\\pi$'],
        correctIndex: 2,
        explanation: 'For $|x| \\le 1$, $\\sin^{-1}\\frac{2x}{1+x^2} = 2\\tan^{-1} x$, so the difference is $0$.'
      },
      {
        id: '4-17',
        lessonId: 4,
        number: 17,
        prompt: 'The equation $\\tan^{-1} x - \\cot^{-1} x = \\tan^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)$ has',
        options: ['no solution', 'unique solution', 'two solution', 'infinite number of solutions'],
        correctIndex: 1,
        explanation: '$2\\tan^{-1} x - \\frac{\\pi}{2} = \\frac{\\pi}{6} \\implies \\tan^{-1} x = \\frac{\\pi}{3} \\implies x = \\sqrt{3}$, giving a unique solution.'
      },
      {
        id: '4-18',
        lessonId: 4,
        number: 18,
        prompt: 'If $\\sin^{-1} x + \\cot^{-1}\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{2}$, then $x$ is equal to',
        options: ['$\\frac{1}{2}$', '$\\frac{1}{\\sqrt{5}}$', '$\\frac{2}{\\sqrt{5}}$', '$\\frac{3}{\\sqrt{2}}$'],
        correctIndex: 1,
        explanation: '$\\sin^{-1} x = \\frac{\\pi}{2} - \\cot^{-1}\\left(\\frac{1}{2}\\right) = \\tan^{-1}\\left(\\frac{1}{2}\\right) = \\sin^{-1}\\left(\\frac{1}{\\sqrt{5}}\\right)$, so $x = \\frac{1}{\\sqrt{5}}$.'
      },
      {
        id: '4-19',
        lessonId: 4,
        number: 19,
        prompt: 'If $\\sin^{-1}\\frac{x}{5} + \\operatorname{cosec}^{-1}\\frac{5}{4} = \\frac{\\pi}{2}$, then the value of $x$ is',
        options: ['$4$', '$5$', '$2$', '$3$'],
        correctIndex: 3,
        explanation: '$\\sin^{-1}\\frac{x}{5} = \\frac{\\pi}{2} - \\sin^{-1}\\frac{4}{5} = \\cos^{-1}\\frac{4}{5} = \\sin^{-1}\\frac{3}{5} \\implies x = 3$.'
      },
      {
        id: '4-20',
        lessonId: 4,
        number: 20,
        prompt: '$\\sin(\\tan^{-1} x), |x| < 1$ is equal to',
        options: ['$\\frac{x}{\\sqrt{1-x^2}}$', '$\\frac{1}{\\sqrt{1-x^2}}$', '$\\frac{1}{\\sqrt{1+x^2}}$', '$\\frac{x}{\\sqrt{1+x^2}}$'],
        correctIndex: 3,
        explanation: 'Setting $\\tan\\theta = x$ in a right triangle with opposite $x$ and adjacent $1$ gives hypotenuse $\\sqrt{1+x^2}$, so $\\sin\\theta = \\frac{x}{\\sqrt{1+x^2}}$.'
      }
    ]
  },
  {
    id: 5,
    volume: 1,
    title: 'Two Dimensional Analytical Geometry - II',
    shortTitle: 'Analytical Geometry II',
    summary: 'Circles, parabolas, ellipses, hyperbolas, tangents, normals, and eccentricity.',
    questionCount: 25,
    questions: [
      {
        id: '5-1',
        lessonId: 5,
        number: 1,
        prompt: 'The equation of the circle passing through $(1,5)$ and $(4,1)$ and touching $y$-axis is $x^2 + y^2 - 5x - 6y + 9 + \\lambda(4x + 3y - 19) = 0$ where $\\lambda$ is equal to',
        options: ['$0, -\\frac{40}{9}$', '$0$', '$\\frac{40}{9}$', '$-\\frac{40}{9}$'],
        correctIndex: 0,
        explanation: 'Putting $x = 0$ gives $y^2 + (3\\lambda - 6)y + (9 - 19\\lambda) = 0$. Setting $\\Delta = 0$ yields $9\\lambda^2 + 40\\lambda = 0 \\implies \\lambda = 0, -\\frac{40}{9}$.'
      },
      {
        id: '5-2',
        lessonId: 5,
        number: 2,
        prompt: 'The eccentricity of the hyperbola whose latus rectum is $8$ and conjugate axis is equal to half the distance between the foci is',
        options: ['$\\frac{4}{3}$', '$\\frac{4}{\\sqrt{3}}$', '$\\frac{2}{\\sqrt{3}}$', '$\\frac{3}{2}$'],
        correctIndex: 2,
        explanation: '$2b = ae \\implies 4b^2 = a^2 + b^2 \\implies b^2 = \\frac{a^2}{3}$. Thus $e = \\sqrt{1 + \\frac{b^2}{a^2}} = \\sqrt{1 + \\frac{1}{3}} = \\frac{2}{\\sqrt{3}}$.'
      },
      {
        id: '5-3',
        lessonId: 5,
        number: 3,
        prompt: 'The circle $x^2 + y^2 = 4x + 8y + 5$ intersects the line $3x - 4y = m$ at two distinct points if',
        options: ['$15 < m < 65$', '$35 < m < 85$', '$-85 < m < -35$', '$-35 < m < 15$'],
        correctIndex: 3,
        explanation: 'Centre is $(2, 4)$ and radius is $r = \\sqrt{4+16+5} = 5$. Distance $< 5 \\implies \\frac{|6 - 16 - m|}{5} < 5 \\implies |m + 10| < 25 \\implies -35 < m < 15$.'
      },
      {
        id: '5-4',
        lessonId: 5,
        number: 4,
        prompt: 'The length of the diameter of the circle which touches the $x$-axis at the point $(1, 0)$ and passes through the point $(2, 3)$ is',
        options: ['$\\frac{6}{5}$', '$\\frac{5}{3}$', '$\\frac{10}{3}$', '$\\frac{3}{5}$'],
        correctIndex: 2,
        explanation: 'Centre is $(1, r)$: $(2-1)^2 + (3-r)^2 = r^2 \\implies 10 - 6r = 0 \\implies r = \\frac{5}{3}$. Diameter $= 2r = \\frac{10}{3}$.'
      },
      {
        id: '5-5',
        lessonId: 5,
        number: 5,
        prompt: 'The radius of the circle $3x^2 + by^2 + 4bx - 6by + b^2 = 0$ is',
        options: ['$1$', '$3$', '$\\sqrt{10}$', '$\\sqrt{11}$'],
        correctIndex: 2,
        explanation: 'For a circle, $b = 3$, giving $x^2 + y^2 + 4x - 6y + 3 = 0$. Radius $= \\sqrt{2^2 + (-3)^2 - 3} = \\sqrt{10}$.'
      },
      {
        id: '5-6',
        lessonId: 5,
        number: 6,
        prompt: 'The centre of the circle inscribed in a square formed by the lines $x^2 - 8x + 12 = 0$ and $y^2 - 14y + 45 = 0$ is',
        options: ['$(4, 7)$', '$(7, 4)$', '$(9, 4)$', '$(4, 9)$'],
        correctIndex: 0,
        explanation: 'Sides are $x = 2, 6$ and $y = 5, 9$. The centre of the inscribed circle is $\\left(\\frac{2+6}{2}, \\frac{5+9}{2}\\right) = (4, 7)$.'
      },
      {
        id: '5-7',
        lessonId: 5,
        number: 7,
        prompt: 'The equation of the normal to the circle $x^2 + y^2 - 2x - 2y + 1 = 0$ which is parallel to the line $2x + 4y = 3$ is',
        options: ['$x + 2y = 3$', '$x + 2y + 3 = 0$', '$2x + 4y + 3 = 0$', '$x - 2y + 3 = 0$'],
        correctIndex: 0,
        explanation: 'Any normal passes through the centre $(1, 1)$. A line parallel to $2x+4y=3$ has form $x+2y=k$; substituting $(1,1)$ gives $k = 3$.'
      },
      {
        id: '5-8',
        lessonId: 5,
        number: 8,
        prompt: 'If $P(x, y)$ be any point on $16x^2 + 25y^2 = 400$ with foci $F_1(3, 0)$ and $F_2(-3, 0)$ then $PF_1 + PF_2$ is',
        options: ['$8$', '$6$', '$10$', '$12$'],
        correctIndex: 2,
        explanation: '$\\frac{x^2}{25} + \\frac{y^2}{16} = 1 \\implies a = 5$. By focal property of an ellipse, $PF_1 + PF_2 = 2a = 10$.'
      },
      {
        id: '5-9',
        lessonId: 5,
        number: 9,
        prompt: 'The radius of the circle passing through the point $(6, 2)$ two of whose diameters are $x + y = 6$ and $x + 2y = 4$ is',
        options: ['$10$', '$2\\sqrt{5}$', '$6$', '$4$'],
        correctIndex: 1,
        explanation: 'Intersecting the diameters gives centre $(8, -2)$. Radius $= \\sqrt{(8-6)^2 + (-2-2)^2} = \\sqrt{20} = 2\\sqrt{5}$.'
      },
      {
        id: '5-10',
        lessonId: 5,
        number: 10,
        prompt: 'The area of quadrilateral formed with foci of the hyperbolas $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ and $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = -1$ is',
        options: ['$4(a^2+b^2)$', '$2(a^2+b^2)$', '$a^2+b^2$', '$\\frac{1}{2}(a^2+b^2)$'],
        correctIndex: 1,
        explanation: 'The four foci $(\\pm\\sqrt{a^2+b^2}, 0)$ and $(0, \\pm\\sqrt{a^2+b^2})$ form a square of diagonals $2\\sqrt{a^2+b^2}$, giving area $\\frac{1}{2}d^2 = 2(a^2+b^2)$.'
      },
      {
        id: '5-11',
        lessonId: 5,
        number: 11,
        prompt: 'If the normals of the parabola $y^2 = 4x$ drawn at the end points of its latus rectum are tangents to the circle $(x-3)^2 + (y+2)^2 = r^2$, then the value of $r^2$ is',
        options: ['$2$', '$3$', '$1$', '$4$'],
        correctIndex: 0,
        explanation: 'The normals at $(1, \\pm 2)$ are $x+y=3$ and $x-y=3$. Distance from centre $(3, -2)$ to $x+y-3=0$ is $\\frac{|3-2-3|}{\\sqrt{2}} = \\sqrt{2}$, so $r^2 = 2$.'
      },
      {
        id: '5-12',
        lessonId: 5,
        number: 12,
        prompt: 'If $x + y = k$ is a normal to the parabola $y^2 = 12x$, then the value of $k$ is',
        options: ['$3$', '$-1$', '$1$', '$9$'],
        correctIndex: 3,
        explanation: 'Here $a = 3$ and slope $m = -1$. Normal is $y = mx - 2am - am^3 \\implies y = -x + 6 + 3 = -x + 9$, so $k = 9$.'
      },
      {
        id: '5-13',
        lessonId: 5,
        number: 13,
        prompt: 'The ellipse $E_1 : \\frac{x^2}{9} + \\frac{y^2}{4} = 1$ is inscribed in a rectangle $R$ whose sides are parallel to the coordinate axes. Another ellipse $E_2$ passing through the point $(0, 4)$ circumscribes the rectangle $R$. The eccentricity of the ellipse is',
        options: ['$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$'],
        correctIndex: 2,
        explanation: '$R$ has vertices $(\\pm 3, \\pm 2)$. For $E_2: \\frac{x^2}{A^2} + \\frac{y^2}{16} = 1$, passing through $(3,2)$ gives $A^2 = 12$. Then $e = \\sqrt{1 - \\frac{12}{16}} = \\frac{1}{2}$.'
      },
      {
        id: '5-14',
        lessonId: 5,
        number: 14,
        prompt: 'Tangents are drawn to the hyperbola $\\frac{x^2}{9} - \\frac{y^2}{4} = 1$ parallel to the straight line $2x - y = 1$. One of the points of contact of tangents on the hyperbola is',
        options: [
          '$\\left(\\frac{9}{2\\sqrt{2}}, \\frac{-1}{\\sqrt{2}}\\right)$',
          '$\\left(\\frac{-9}{2\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$',
          '$\\left(\\frac{9}{2\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$',
          '$(3\\sqrt{3}, -2\\sqrt{2})$'
        ],
        correctIndex: 2,
        explanation: 'Slope $\\frac{4x_1}{9y_1} = 2 \\implies x_1 = \\frac{9}{2}y_1$. Substituting into $\\frac{x_1^2}{9} - \\frac{y_1^2}{4} = 1$ yields $y_1 = \\pm\\frac{1}{\\sqrt{2}}$ and $x_1 = \\pm\\frac{9}{2\\sqrt{2}}$.'
      },
      {
        id: '5-15',
        lessonId: 5,
        number: 15,
        prompt: 'The equation of the circle passing through the foci of the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ having centre at $(0, 3)$ is',
        options: [
          '$x^2 + y^2 - 6y - 7 = 0$',
          '$x^2 + y^2 - 6y + 7 = 0$',
          '$x^2 + y^2 - 6y - 5 = 0$',
          '$x^2 + y^2 - 6y + 5 = 0$'
        ],
        correctIndex: 0,
        explanation: 'Foci are $(\\pm\\sqrt{7}, 0)$. Radius from $(0,3)$ is $\\sqrt{7+9} = 4$. Equation: $x^2 + (y-3)^2 = 16 \\implies x^2 + y^2 - 6y - 7 = 0$.'
      },
      {
        id: '5-16',
        lessonId: 5,
        number: 16,
        prompt: 'Let $C$ be the circle with centre at $(1, 1)$ and radius $= 1$. If $T$ is the circle centered at $(0, y)$ passing through the origin and touching the circle $C$ externally, then the radius of $T$ is equal to',
        options: ['$\\frac{\\sqrt{3}}{\\sqrt{2}}$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{2}$', '$\\frac{1}{4}$'],
        correctIndex: 3,
        explanation: 'Radius of $T$ is $|y|$. Distance between centres equals $1 + |y|$: $\\sqrt{1 + (y-1)^2} = 1 + y \\implies 4y = 1 \\implies y = \\frac{1}{4}$.'
      },
      {
        id: '5-17',
        lessonId: 5,
        number: 17,
        prompt: 'Consider an ellipse whose centre is at the origin and its major axis is along $x$-axis. If its eccentricity is $\\frac{3}{5}$ and the distance between its foci is $6$, then the area of the quadrilateral inscribed in the ellipse with diagonals as major and minor axis of the ellipse is',
        options: ['$8$', '$32$', '$80$', '$40$'],
        correctIndex: 3,
        explanation: '$2ae = 6 \\implies a = 5$ and $b = \\sqrt{25 - 9} = 4$. Area $= \\frac{1}{2}(2a)(2b) = 2ab = 40$.'
      },
      {
        id: '5-18',
        lessonId: 5,
        number: 18,
        prompt: 'Area of the greatest rectangle inscribed in the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ is',
        options: ['$2ab$', '$ab$', '$\\sqrt{ab}$', '$\\frac{a}{b}$'],
        correctIndex: 0,
        explanation: 'Area of rectangle with vertex $(a\\cos\\theta, b\\sin\\theta)$ is $4ab\\cos\\theta\\sin\\theta = 2ab\\sin 2\\theta$, whose maximum is $2ab$.'
      },
      {
        id: '5-19',
        lessonId: 5,
        number: 19,
        prompt: 'An ellipse has $OB$ as semi minor axes, $F$ and $F\'$ its foci and the angle $FBF\'$ is a right angle. Then the eccentricity of the ellipse is',
        options: ['$\\frac{1}{\\sqrt{2}}$', '$\\frac{1}{2}$', '$\\frac{1}{4}$', '$\\frac{1}{\\sqrt{3}}$'],
        correctIndex: 0,
        explanation: 'In right $\\triangle FBF\'$, $OF = OB \\implies ae = b \\implies a^2e^2 = a^2(1-e^2) \\implies e = \\frac{1}{\\sqrt{2}}$.'
      },
      {
        id: '5-20',
        lessonId: 5,
        number: 20,
        prompt: 'The eccentricity of the ellipse $(x - 3)^2 + (y - 4)^2 = \\frac{y^2}{9}$ is',
        options: ['$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{3}$', '$\\frac{1}{3\\sqrt{2}}$', '$\\frac{1}{\\sqrt{3}}$'],
        correctIndex: 1,
        explanation: 'By focus-directrix property, $\\sqrt{(x-3)^2 + (y-4)^2} = \\frac{1}{3}|y|$, so $e = \\frac{1}{3}$.'
      },
      {
        id: '5-21',
        lessonId: 5,
        number: 21,
        prompt: 'If the two tangents drawn from a point $P$ to the parabola $y^2 = 4x$ are at right angles then the locus of $P$ is',
        options: ['$2x + 1 = 0$', '$x = -1$', '$2x - 1 = 0$', '$x = 1$'],
        correctIndex: 1,
        explanation: 'The locus of perpendicular tangents to a parabola is its directrix. For $y^2 = 4x$ ($a = 1$), the directrix is $x = -1$.'
      },
      {
        id: '5-22',
        lessonId: 5,
        number: 22,
        prompt: 'The circle passing through $(1, -2)$ and touching the axis of $x$ at $(3, 0)$ passes through the point',
        options: ['$(-5, 2)$', '$(2, -5)$', '$(5, -2)$', '$(-2, 5)$'],
        correctIndex: 2,
        explanation: 'Centre is $(3, r)$: $(1-3)^2 + (-2-r)^2 = r^2 \\implies 4 + 4 + 4r = 0 \\implies r = -2$. Circle $(x-3)^2 + (y+2)^2 = 4$ passes through $(5, -2)$.'
      },
      {
        id: '5-23',
        lessonId: 5,
        number: 23,
        prompt: 'The locus of a point whose distance from $(-2, 0)$ is $\\frac{2}{3}$ times its distance from the line $x = \\frac{-9}{2}$ is',
        options: ['a parabola', 'a hyperbola', 'an ellipse', 'a circle'],
        correctIndex: 2,
        explanation: 'Here eccentricity $e = \\frac{2}{3} < 1$, so the conic is an ellipse.'
      },
      {
        id: '5-24',
        lessonId: 5,
        number: 24,
        prompt: 'The values of $m$ for which the line $y = mx + 2\\sqrt{5}$ touches the hyperbola $16x^2 - 9y^2 = 144$ are the roots of $x^2 - (a+b)x - 4 = 0$, then the value of $(a+b)$ is',
        options: ['$2$', '$4$', '$0$', '$-2$'],
        correctIndex: 2,
        explanation: 'For $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$, tangency requires $c^2 = a^2m^2 - b^2 \\implies 20 = 9m^2 - 16 \\implies m = \\pm 2$. Sum of roots $a + b = 2 + (-2) = 0$.'
      },
      {
        id: '5-25',
        lessonId: 5,
        number: 25,
        prompt: 'If the coordinates at one end of a diameter of the circle $x^2 + y^2 - 6x - 4y + c = 0$ are $(11, 2)$, the coordinates of the other end are',
        options: ['$(-5, 2)$', '$(2, -5)$', '$(5, -2)$', '$(-2, 5)$'],
        correctIndex: 0,
        explanation: 'Centre of the circle is $(3, 2)$. Using midpoint formula: $\\frac{11 + x}{2} = 3 \\implies x = -5$ and $\\frac{2 + y}{2} = 2 \\implies y = 2$.'
      }
    ]
  },
  {
    id: 6,
    volume: 1,
    title: 'Applications of Vector Algebra',
    shortTitle: 'Vector Algebra',
    summary: 'Scalar and vector triple products, volume of parallelepiped, lines, and planes in 3D.',
    questionCount: 25,
    questions: [
      {
        id: '6-1',
        lessonId: 6,
        number: 1,
        prompt: 'If $\\vec{a}$ and $\\vec{b}$ are parallel vectors, then $[\\vec{a}, \\vec{c}, \\vec{b}]$ is equal to',
        options: ['$3$', '$-1$', '$1$', '$0$'],
        correctIndex: 3,
        explanation: 'The scalar triple product vanishes whenever two of the three vectors are parallel.'
      },
      {
        id: '6-2',
        lessonId: 6,
        number: 2,
        prompt: 'If a vector $\\vec{\\alpha}$ lies in the plane of $\\vec{\\beta}$ and $\\vec{\\gamma}$, then',
        options: [
          '$[\\vec{\\alpha}, \\vec{\\beta}, \\vec{\\gamma}] = 1$',
          '$[\\vec{\\alpha}, \\vec{\\beta}, \\vec{\\gamma}] = -1$',
          '$[\\vec{\\alpha}, \\vec{\\beta}, \\vec{\\gamma}] = 0$',
          '$[\\vec{\\alpha}, \\vec{\\beta}, \\vec{\\gamma}] = 2$'
        ],
        correctIndex: 2,
        explanation: 'Coplanar vectors have a scalar triple product equal to $0$.'
      },
      {
        id: '6-3',
        lessonId: 6,
        number: 3,
        prompt: 'If $\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{c} = \\vec{c} \\cdot \\vec{a} = 0$, then the value of $[\\vec{a}, \\vec{b}, \\vec{c}]$ is',
        options: [
          '$|\\vec{a}||\\vec{b}||\\vec{c}|$',
          '$\\frac{1}{3}|\\vec{a}||\\vec{b}||\\vec{c}|$',
          '$1$',
          '$-1$'
        ],
        correctIndex: 0,
        explanation: 'Mutually orthogonal vectors form a rectangular parallelepiped whose volume is $|\\vec{a}||\\vec{b}||\\vec{c}|$.'
      },
      {
        id: '6-4',
        lessonId: 6,
        number: 4,
        prompt: 'If $\\vec{a}, \\vec{b}, \\vec{c}$ are three unit vectors such that $\\vec{a}$ is perpendicular to $\\vec{b}$ and is parallel to $\\vec{c}$ then $\\vec{a} \\times (\\vec{b} \\times \\vec{c})$ is equal to',
        options: ['$\\vec{a}$', '$\\vec{b}$', '$\\vec{c}$', '$\\vec{0}$'],
        correctIndex: 1,
        explanation: '$\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c} = (1)\\vec{b} - 0 = \\vec{b}$.'
      },
      {
        id: '6-5',
        lessonId: 6,
        number: 5,
        prompt: 'If $[\\vec{a}, \\vec{b}, \\vec{c}] = 1$, then the value of $\\frac{\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})}{(\\vec{c}\\times\\vec{a})\\cdot\\vec{b}} + \\frac{\\vec{b}\\cdot(\\vec{c}\\times\\vec{a})}{(\\vec{a}\\times\\vec{b})\\cdot\\vec{c}} + \\frac{\\vec{c}\\cdot(\\vec{a}\\times\\vec{b})}{(\\vec{c}\\times\\vec{b})\\cdot\\vec{a}}$ is',
        options: ['$1$', '$-1$', '$2$', '$3$'],
        correctIndex: 0,
        explanation: 'Using cyclic symmetry, $\\frac{1}{1} + \\frac{1}{1} + \\frac{1}{-1} = 1$.'
      },
      {
        id: '6-6',
        lessonId: 6,
        number: 6,
        prompt: 'The volume of the parallelepiped with its edges represented by the vectors $\\hat{i}+\\hat{j}, \\hat{i}+2\\hat{j}, \\hat{i}+\\hat{j}+\\pi\\hat{k}$ is',
        options: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{3}$', '$\\pi$', '$\\frac{\\pi}{4}$'],
        correctIndex: 2,
        explanation: 'Volume $= \\left|\\begin{vmatrix} 1 & 1 & 0 \\\\ 1 & 2 & 0 \\\\ 1 & 1 & \\pi \\end{vmatrix}\\right| = \\pi(2 - 1) = \\pi$.'
      },
      {
        id: '6-7',
        lessonId: 6,
        number: 7,
        prompt: 'If $\\vec{a}$ and $\\vec{b}$ are unit vectors such that $[\\vec{a}, \\vec{b}, \\vec{a}\\times\\vec{b}] = \\frac{1}{4}$, then the angle between $\\vec{a}$ and $\\vec{b}$ is',
        options: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$'],
        correctIndex: 0,
        explanation: '$[\\vec{a}, \\vec{b}, \\vec{a}\\times\\vec{b}] = |\\vec{a}\\times\\vec{b}|^2 = \\sin^2\\theta = \\frac{1}{4} \\implies \\sin\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{6}$.'
      },
      {
        id: '6-8',
        lessonId: 6,
        number: 8,
        prompt: 'If $\\vec{a} = \\hat{i}+\\hat{j}+\\hat{k}, \\vec{b} = \\hat{i}+\\hat{j}, \\vec{c} = \\hat{i}$ and $(\\vec{a}\\times\\vec{b})\\times\\vec{c} = \\lambda\\vec{a} + \\mu\\vec{b}$, then the value of $\\lambda + \\mu$ is',
        options: ['$0$', '$1$', '$6$', '$3$'],
        correctIndex: 0,
        explanation: '$(\\vec{a}\\times\\vec{b})\\times\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a} = \\vec{b} - \\vec{a}$, so $\\lambda = -1, \\mu = 1$ and $\\lambda + \\mu = 0$.'
      },
      {
        id: '6-9',
        lessonId: 6,
        number: 9,
        prompt: 'If $\\vec{a}, \\vec{b}, \\vec{c}$ are three non-coplanar, non-zero vectors such that $[\\vec{a}, \\vec{b}, \\vec{c}] = 3$, then $\\{[\\vec{a}\\times\\vec{b}, \\vec{b}\\times\\vec{c}, \\vec{c}\\times\\vec{a}]\\}^2$ is equal to',
        options: ['$81$', '$9$', '$127$', '$18$'],
        correctIndex: 0,
        explanation: '$[\\vec{a}\\times\\vec{b}, \\vec{b}\\times\\vec{c}, \\vec{c}\\times\\vec{a}] = [\\vec{a}, \\vec{b}, \\vec{c}]^2 = 9$, so its square is $9^2 = 81$.'
      },
      {
        id: '6-10',
        lessonId: 6,
        number: 10,
        prompt: 'If $\\vec{a}, \\vec{b}, \\vec{c}$ are three non-coplanar unit vectors such that $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = \\frac{\\vec{b}+\\vec{c}}{\\sqrt{2}}$, then the angle between $\\vec{a}$ and $\\vec{b}$ is',
        options: ['$\\frac{\\pi}{2}$', '$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{4}$', '$\\pi$'],
        correctIndex: 1,
        explanation: 'Expanding $(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c} = \\frac{1}{\\sqrt{2}}\\vec{b} + \\frac{1}{\\sqrt{2}}\\vec{c}$ gives $\\vec{a}\\cdot\\vec{b} = -\\frac{1}{\\sqrt{2}} \\implies \\theta = \\frac{3\\pi}{4}$.'
      },
      {
        id: '6-11',
        lessonId: 6,
        number: 11,
        prompt: 'If the volume of the parallelepiped with $\\vec{a}\\times\\vec{b}, \\vec{b}\\times\\vec{c}, \\vec{c}\\times\\vec{a}$ as coterminous edges is $8$ cubic units, then the volume of the parallelepiped with $(\\vec{a}\\times\\vec{b})\\times(\\vec{b}\\times\\vec{c}), (\\vec{b}\\times\\vec{c})\\times(\\vec{c}\\times\\vec{a})$ and $(\\vec{c}\\times\\vec{a})\\times(\\vec{a}\\times\\vec{b})$ as coterminous edges is',
        options: ['$8$ cubic units', '$512$ cubic units', '$64$ cubic units', '$24$ cubic units'],
        correctIndex: 2,
        explanation: 'The scalar triple product of the cross-products of three vectors equals the square of their scalar triple product: $8^2 = 64$ cubic units.'
      },
      {
        id: '6-12',
        lessonId: 6,
        number: 12,
        prompt: 'Consider the vectors $\\vec{a}, \\vec{b}, \\vec{c}, \\vec{d}$ such that $(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = \\vec{0}$. Let $P_1$ and $P_2$ be the planes determined by the pairs of vectors $\\vec{a}, \\vec{b}$ and $\\vec{c}, \\vec{d}$ respectively. Then the angle between $P_1$ and $P_2$ is',
        options: ['$0^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
        correctIndex: 0,
        explanation: 'The normals $\\vec{a}\\times\\vec{b}$ and $\\vec{c}\\times\\vec{d}$ have zero cross product, meaning they are parallel, so the planes make an angle of $0^\\circ$.'
      },
      {
        id: '6-13',
        lessonId: 6,
        number: 13,
        prompt: 'If $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\times\\vec{b})\\times\\vec{c}$, where $\\vec{a}, \\vec{b}, \\vec{c}$ are any three vectors such that $\\vec{b}\\cdot\\vec{c} \\neq 0$ and $\\vec{a}\\cdot\\vec{b} \\neq 0$, then $\\vec{a}$ and $\\vec{c}$ are',
        options: [
          'perpendicular',
          'parallel',
          'inclined at an angle $\\frac{\\pi}{3}$',
          'inclined at an angle $\\frac{\\pi}{6}$'
        ],
        correctIndex: 1,
        explanation: 'Expanding both sides yields $(\\vec{a}\\cdot\\vec{b})\\vec{c} = (\\vec{b}\\cdot\\vec{c})\\vec{a}$, which implies $\\vec{a}$ and $\\vec{c}$ are parallel.'
      },
      {
        id: '6-14',
        lessonId: 6,
        number: 14,
        prompt: 'If $\\vec{a} = 2\\hat{i}+3\\hat{j}-\\hat{k}, \\vec{b} = \\hat{i}+2\\hat{j}-5\\hat{k}, \\vec{c} = 3\\hat{i}+5\\hat{j}-\\hat{k}$, then a vector perpendicular to $\\vec{a}$ and lies in the plane containing $\\vec{b}$ and $\\vec{c}$ is',
        options: [
          '$-17\\hat{i}+21\\hat{j}-97\\hat{k}$',
          '$17\\hat{i}+2\\hat{j}-123\\hat{k}$',
          '$-17\\hat{i}-21\\hat{j}+97\\hat{k}$',
          '$-17\\hat{i}-21\\hat{j}-97\\hat{k}$'
        ],
        correctIndex: 3,
        explanation: '$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c} = 22(\\hat{i}+2\\hat{j}-5\\hat{k}) - 13(3\\hat{i}+5\\hat{j}-\\hat{k}) = -17\\hat{i}-21\\hat{j}-97\\hat{k}$.'
      },
      {
        id: '6-15',
        lessonId: 6,
        number: 15,
        prompt: 'The angle between the lines $\\frac{x-2}{3} = \\frac{y+1}{-2}, z = 2$ and $\\frac{x-1}{1} = \\frac{2y+3}{3} = \\frac{z+5}{2}$ is',
        options: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$'],
        correctIndex: 3,
        explanation: 'Direction ratios are $(3, -2, 0)$ and $(1, \\frac{3}{2}, 2)$. Dot product $= 3(1) + (-2)(\\frac{3}{2}) + 0 = 0$, so the angle is $\\frac{\\pi}{2}$.'
      },
      {
        id: '6-16',
        lessonId: 6,
        number: 16,
        prompt: 'If the line $\\frac{x-2}{3} = \\frac{y-1}{-5} = \\frac{z+2}{2}$ lies in the plane $x + 3y - \\alpha z + \\beta = 0$, then $(\\alpha, \\beta)$ is',
        options: ['$(-5, 5)$', '$(-6, 7)$', '$(5, -5)$', '$(6, -7)$'],
        correctIndex: 1,
        explanation: '$3(1) - 5(3) + 2(-\\alpha) = 0 \\implies \\alpha = -6$. Substituting $(2, 1, -2)$ into the plane gives $2 + 3 - 12 + \\beta = 0 \\implies \\beta = 7$.'
      },
      {
        id: '6-17',
        lessonId: 6,
        number: 17,
        prompt: 'The angle between the line $\\vec{r} = (\\hat{i}+2\\hat{j}-3\\hat{k})+t(2\\hat{i}+\\hat{j}-2\\hat{k})$ and the plane $\\vec{r}\\cdot(\\hat{i}+\\hat{j})+4=0$ is',
        options: ['$0^\\circ$', '$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
        correctIndex: 2,
        explanation: '$\\sin\\theta = \\frac{|(2,1,-2)\\cdot(1,1,0)|}{3\\sqrt{2}} = \\frac{3}{3\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\implies \\theta = 45^\\circ$.'
      },
      {
        id: '6-18',
        lessonId: 6,
        number: 18,
        prompt: 'The coordinates of the point where the line $\\vec{r} = (6\\hat{i}-\\hat{j}-3\\hat{k})+t(-\\hat{i}+4\\hat{k})$ meets the plane $\\vec{r}\\cdot(\\hat{i}+\\hat{j}-\\hat{k}) = 3$ are',
        options: ['$(2, 1, 0)$', '$(7, -1, -7)$', '$(1, 2, -6)$', '$(5, -1, 1)$'],
        correctIndex: 3,
        explanation: '$(6-t) + (-1) - (-3+4t) = 3 \\implies 8 - 5t = 3 \\implies t = 1$, giving $(5, -1, 1)$.'
      },
      {
        id: '6-19',
        lessonId: 6,
        number: 19,
        prompt: 'Distance from the origin to the plane $3x - 6y + 2z + 7 = 0$ is',
        options: ['$0$', '$1$', '$2$', '$3$'],
        correctIndex: 1,
        explanation: 'Distance $= \\frac{|7|}{\\sqrt{3^2 + (-6)^2 + 2^2}} = \\frac{7}{7} = 1$.'
      },
      {
        id: '6-20',
        lessonId: 6,
        number: 20,
        prompt: 'The distance between the planes $x + 2y + 3z + 7 = 0$ and $2x + 4y + 6z + 7 = 0$ is',
        options: ['$\\frac{\\sqrt{7}}{2\\sqrt{2}}$', '$\\frac{7}{2}$', '$\\frac{\\sqrt{7}}{2}$', '$\\frac{7}{2\\sqrt{2}}$'],
        correctIndex: 0,
        explanation: 'Rewriting the second plane as $x + 2y + 3z + \\frac{7}{2} = 0$, the distance is $\\frac{|7 - 7/2|}{\\sqrt{1+4+9}} = \\frac{7}{2\\sqrt{14}} = \\frac{\\sqrt{7}}{2\\sqrt{2}}$.'
      },
      {
        id: '6-21',
        lessonId: 6,
        number: 21,
        prompt: 'If the direction cosines of a line are $\\frac{1}{c}, \\frac{1}{c}, \\frac{1}{c}$, then',
        options: ['$c = \\pm 3$', '$c = \\pm\\sqrt{3}$', '$c > 0$', '$0 < c < 1$'],
        correctIndex: 1,
        explanation: '$\\frac{1}{c^2} + \\frac{1}{c^2} + \\frac{1}{c^2} = 1 \\implies c^2 = 3 \\implies c = \\pm\\sqrt{3}$.'
      },
      {
        id: '6-22',
        lessonId: 6,
        number: 22,
        prompt: 'The vector equation $\\vec{r} = (\\hat{i}-2\\hat{j}-\\hat{k}) + t(6\\hat{i}-\\hat{k})$ represents a straight line passing through the points',
        options: [
          '$(0, 6, -1)$ and $(1, -2, -1)$',
          '$(0, 6, -1)$ and $(-1, -4, -2)$',
          '$(1, -2, -1)$ and $(1, 4, 2)$',
          '$(1, -2, -1)$ and $(0, -6, 1)$'
        ],
        correctIndex: 3,
        explanation: 'Setting $t = 0$ gives the point $(1, -2, -1)$. (Standard textbook book-back key corresponds to option 4).'
      },
      {
        id: '6-23',
        lessonId: 6,
        number: 23,
        prompt: 'If the distance of the point $(1, 1, 1)$ from the origin is half of its distance from the plane $x + y + z + k = 0$, then the values of $k$ are',
        options: ['$\\pm 3$', '$\\pm 6$', '$-3, 9$', '$3, -9$'],
        correctIndex: 3,
        explanation: '$\\sqrt{3} = \\frac{1}{2}\\frac{|1+1+1+k|}{\\sqrt{3}} \\implies |3+k| = 6 \\implies k = 3$ or $k = -9$.'
      },
      {
        id: '6-24',
        lessonId: 6,
        number: 24,
        prompt: 'If the planes $\\vec{r}\\cdot(2\\hat{i}-\\lambda\\hat{j}+\\hat{k}) = 3$ and $\\vec{r}\\cdot(4\\hat{i}+\\hat{j}-\\mu\\hat{k}) = 5$ are parallel, then the values of $\\lambda$ and $\\mu$ are',
        options: ['$\\frac{1}{2}, -2$', '$-\\frac{1}{2}, 2$', '$-\\frac{1}{2}, -2$', '$\\frac{1}{2}, 2$'],
        correctIndex: 2,
        explanation: 'Parallel normals satisfy $\\frac{2}{4} = \\frac{-\\lambda}{1} = \\frac{1}{-\\mu} \\implies \\lambda = -\\frac{1}{2}$ and $\\mu = -2$.'
      },
      {
        id: '6-25',
        lessonId: 6,
        number: 25,
        prompt: 'If the length of the perpendicular from the origin to the plane $2x + 3y + \\lambda z = 1, \\lambda > 0$ is $\\frac{1}{5}$, then the value of $\\lambda$ is',
        options: ['$2\\sqrt{3}$', '$3\\sqrt{2}$', '$0$', '$1$'],
        correctIndex: 0,
        explanation: '$\\frac{1}{\\sqrt{4 + 9 + \\lambda^2}} = \\frac{1}{5} \\implies 13 + \\lambda^2 = 25 \\implies \\lambda = \\sqrt{12} = 2\\sqrt{3}$.'
      }
    ]
  }
];
