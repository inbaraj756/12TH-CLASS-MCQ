export const LESSON_FORMULAS: Record<number, { title: string; items: string[] }> = {
  1: {
    title: 'Matrices & Determinants Keys',
    items: [
      '$A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I_n$',
      '$|\\operatorname{adj} A| = |A|^{n-1}$ and $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2}$',
      '$\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2}A$',
      '$\\operatorname{adj}(AB) = (\\operatorname{adj} B)(\\operatorname{adj} A)$ and $(AB)^{-1} = B^{-1}A^{-1}$',
      '$\\operatorname{adj}(\\lambda A) = \\lambda^{n-1}\\operatorname{adj} A$ and $|kA| = k^n|A|$',
    ],
  },
  2: {
    title: 'Complex Numbers Keys',
    items: [
      '$i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$',
      '$|z_1 z_2| = |z_1||z_2|$ and $|z^n| = |z|^n$',
      '$z\\bar{z} = |z|^2$; if $|z|=1$, then $\\bar{z} = \\frac{1}{z}$',
      '$1 + \\omega + \\omega^2 = 0$ and $\\omega^3 = 1$',
      'Area of triangle $(z, iz, z+iz)$ is $\\frac{1}{2}|z|^2$',
    ],
  },
  3: {
    title: 'Theory of Equations Keys',
    items: [
      'For $x^3 + px^2 + qx + r = 0$: $\\sum\\alpha = -p$, $\\sum\\alpha\\beta = q$, $\\alpha\\beta\\gamma = -r$',
      'Degree of $(f \\circ g)(x)$ is $(\\deg f)(\\deg g)$',
      'Rational Root Theorem: $\\frac{p}{q}$ has $p \\mid a_0$ and $q \\mid a_n$',
      'Descartes’ Rule: positive zeros $\\le$ sign changes in $P(x)$',
    ],
  },
  4: {
    title: 'Inverse Trigonometric Keys',
    items: [
      '$\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}$ for $x \\in [-1, 1]$',
      '$\\tan^{-1} x + \\cot^{-1} x = \\frac{\\pi}{2}$ for $x \\in \\mathbb{R}$',
      '$\\tan^{-1} x + \\tan^{-1} y = \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)$ for $xy < 1$',
      '$2\\tan^{-1} x = \\sin^{-1}\\frac{2x}{1+x^2} = \\cos^{-1}\\frac{1-x^2}{1+x^2}$ for $|x| \\le 1$',
    ],
  },
  5: {
    title: 'Analytical Geometry II Keys',
    items: [
      'Circle $x^2+y^2+2gx+2fy+c=0$: centre $(-g,-f)$, $r=\\sqrt{g^2+f^2-c}$',
      'Parabola $y^2=4ax$: normal $y = mx - 2am - am^3$; perpendicular tangents meet at $x=-a$',
      'Ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$: $PF_1+PF_2 = 2a$, $c^2 = a^2-b^2$, max rectangle $= 2ab$',
      'Hyperbola $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$: $c^2 = a^2+b^2$, tangent condition $c^2 = a^2m^2-b^2$',
    ],
  },
  6: {
    title: 'Vector Algebra Keys',
    items: [
      '$\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$',
      '$[\\vec{a}\\times\\vec{b}, \\vec{b}\\times\\vec{c}, \\vec{c}\\times\\vec{a}] = [\\vec{a}, \\vec{b}, \\vec{c}]^2$',
      'Distance from $(x_1,y_1,z_1)$ to $ax+by+cz+d=0$ is $\\frac{|ax_1+by_1+cz_1+d|}{\\sqrt{a^2+b^2+c^2}}$',
      'Angle between line $\\vec{b}$ and plane normal $\\vec{n}$: $\\sin\\theta = \\frac{|\\vec{b}\\cdot\\vec{n}|}{|\\vec{b}||\\vec{n}|}$',
    ],
  },
  7: {
    title: 'Differential Calculus Keys',
    items: [
      'Sphere volume: $\\frac{dV}{dt} = 4\\pi r^2\\frac{dr}{dt}$',
      'Rolle’s Theorem: $f\'(c) = 0$; MVT: $f\'(c) = \\frac{f(b)-f(a)}{b-a}$',
      'Slope of normal $m_N = -\\frac{1}{m_T}$',
      'Point of inflection: $f\'\'(x) = 0$ with sign change',
    ],
  },
  8: {
    title: 'Differentials & Partial Derivatives Keys',
    items: [
      'Linear approximation: $L(x) = f(x_0) + f\'(x_0)(x - x_0)$',
      'Percentage error in $y = x^n$: $\\frac{dy}{y} = n\\frac{dx}{x}$',
      'Chain rule: $\\frac{dg}{dt} = \\frac{\\partial g}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial g}{\\partial y}\\frac{dy}{dt}$',
      'Mixed partials (Clairaut): $f_{xy} = f_{yx}$',
    ],
  },
  9: {
    title: 'Applications of Integration Keys',
    items: [
      '$\\int_0^a f(x)\\,dx = \\int_0^a f(a-x)\\,dx$',
      '$\\int_{-a}^a f(x)\\,dx = 0$ if $f$ is odd, $2\\int_0^a f(x)\\,dx$ if $f$ is even',
      '$\\frac{\\Gamma(n+2)}{\\Gamma(n)} = n(n+1)$ and $\\int_0^\\infty e^{-ax}x^n\\,dx = \\frac{n!}{a^{n+1}}$',
      'Volume about $x$-axis: $V = \\pi\\int_a^b y^2\\,dx$',
    ],
  },
  10: {
    title: 'Differential Equations Keys',
    items: [
      'Linear ODE $\\frac{dy}{dx} + Py = Q$: $\\text{IF} = e^{\\int P\\,dx}$',
      'Order = highest derivative; Degree = power of highest derivative after clearing radicals',
      'Exponential growth: $P = Ce^{kt}$; decay: $P = Ce^{-kt}$',
      'Particular solution has $0$ arbitrary constants',
    ],
  },
  11: {
    title: 'Probability Distributions Keys',
    items: [
      '$\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$ and $\\sum p_i = 1$',
      'Binomial: $\\mu = np$, $\\sigma^2 = npq$, $P(X=r) = \\binom{n}{r}p^r q^{n-r}$',
      'Bernoulli: $E(X) = p$, $\\operatorname{Var}(X) = pq$',
      '$\\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X)$',
    ],
  },
  12: {
    title: 'Discrete Mathematics Keys',
    items: [
      'Binary operation on $S$: function $S \\times S \\to S$',
      'De Morgan’s laws: $\\neg(p\\lor q) \\equiv \\neg p \\land \\neg q$, $\\neg(p\\land q) \\equiv \\neg p \\lor \\neg q$',
      'Inverse of $P \\to Q$ is $\\neg P \\to \\neg Q$; Contrapositive is $\\neg Q \\to \\neg P$',
      'Number of truth-table rows for $n$ variables is $2^n$',
    ],
  },
};
