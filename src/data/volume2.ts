import { Lesson } from '../types/maths';

export const VOLUME_2_LESSONS: Lesson[] = [
  {
    id: 7,
    volume: 2,
    title: 'Applications of Differential Calculus',
    shortTitle: 'Differential Calculus',
    summary: 'Rate of change, tangents and normals, Rolle’s & Mean Value theorems, maxima and minima.',
    questionCount: 20,
    questions: [
      {
        id: '7-1',
        lessonId: 7,
        number: 1,
        prompt: 'The volume of a sphere is increasing in volume at the rate of $3\\pi\\text{ cm}^3/\\text{sec}$. The rate of change of its radius when radius is $\\frac{1}{2}\\text{ cm}$ is',
        options: ['$3\\text{ cm/s}$', '$2\\text{ cm/s}$', '$1\\text{ cm/s}$', '$\\frac{1}{2}\\text{ cm/s}$'],
        correctIndex: 0,
        explanation: '$V = \\frac{4}{3}\\pi r^3 \\implies \\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$. Substituting $\\frac{dV}{dt} = 3\\pi$ and $r = \\frac{1}{2}$ gives $3\\pi = \\pi \\frac{dr}{dt} \\implies \\frac{dr}{dt} = 3\\text{ cm/s}$.'
      },
      {
        id: '7-2',
        lessonId: 7,
        number: 2,
        prompt: 'A balloon rises straight up at $10\\text{ m/s}$. An observer is $40\\text{ m}$ away from the spot where the balloon left the ground. Find the rate of change of the balloon’s angle of elevation in radian per second when the balloon is $30\\text{ metres}$ above the ground.',
        options: [
          '$\\frac{3}{25}\\text{ radians/sec}$',
          '$\\frac{4}{25}\\text{ radians/sec}$',
          '$\\frac{1}{5}\\text{ radians/sec}$',
          '$\\frac{1}{3}\\text{ radians/sec}$'
        ],
        correctIndex: 1,
        explanation: '$\\tan\\theta = \\frac{h}{40} \\implies \\sec^2\\theta\\frac{d\\theta}{dt} = \\frac{1}{40}\\frac{dh}{dt}$. When $h = 30$, $\\sec\\theta = \\frac{5}{4}$, so $\\frac{d\\theta}{dt} = \\frac{16}{25}\\cdot\\frac{10}{40} = \\frac{4}{25}\\text{ radians/sec}$.'
      },
      {
        id: '7-3',
        lessonId: 7,
        number: 3,
        prompt: 'The position of a particle moving along a horizontal line at any time $t$ is given by $s(t) = 3t^2 - 2t - 8$. The time at which the particle is at rest is',
        options: ['$t = 0$', '$t = \\frac{1}{3}$', '$t = 1$', '$t = 3$'],
        correctIndex: 1,
        explanation: 'Particle is at rest when velocity $s\'(t) = 6t - 2 = 0 \\implies t = \\frac{1}{3}$.'
      },
      {
        id: '7-4',
        lessonId: 7,
        number: 4,
        prompt: 'A stone is thrown up vertically. The height it reaches at time $t$ seconds is given by $x = 80t - 16t^2$. The stone reaches the maximum height in time $t$ seconds is given by',
        options: ['$2$', '$2.5$', '$3$', '$3.5$'],
        correctIndex: 1,
        explanation: 'At maximum height, $\\frac{dx}{dt} = 80 - 32t = 0 \\implies t = \\frac{80}{32} = 2.5$.'
      },
      {
        id: '7-5',
        lessonId: 7,
        number: 5,
        prompt: 'Find the point on the curve $6y = x^3 + 2$ at which $y$-coordinate changes $8$ times as fast as $x$-coordinate is',
        options: ['$(4, 11)$', '$(4, -11)$', '$(-4, 11)$', '$(-4, -11)$'],
        correctIndex: 0,
        explanation: '$6\\frac{dy}{dt} = 3x^2\\frac{dx}{dt}$. Setting $\\frac{dy}{dt} = 8\\frac{dx}{dt}$ gives $48 = 3x^2 \\implies x = \\pm 4$. For $x = 4$, $y = \\frac{66}{6} = 11$, giving $(4, 11)$.'
      },
      {
        id: '7-6',
        lessonId: 7,
        number: 6,
        prompt: 'The abscissa of the point on the curve $f(x) = \\sqrt{8 - 2x}$ at which the slope of the tangent is $-0.25$?',
        options: ['$-8$', '$-4$', '$-2$', '$0$'],
        correctIndex: 1,
        explanation: '$f\'(x) = \\frac{-1}{\\sqrt{8-2x}} = -\\frac{1}{4} \\implies \\sqrt{8-2x} = 4 \\implies 8 - 2x = 16 \\implies x = -4$.'
      },
      {
        id: '7-7',
        lessonId: 7,
        number: 7,
        prompt: 'The slope of the line normal to the curve $f(x) = 2\\cos 4x$ at $x = \\frac{\\pi}{12}$ is',
        options: ['$-4\\sqrt{3}$', '$-4$', '$\\frac{\\sqrt{3}}{12}$', '$4\\sqrt{3}$'],
        correctIndex: 2,
        explanation: '$f\'(x) = -8\\sin 4x$. At $x = \\frac{\\pi}{12}$, $m_T = -8\\sin\\frac{\\pi}{3} = -4\\sqrt{3}$, so normal slope $m_N = \\frac{1}{4\\sqrt{3}} = \\frac{\\sqrt{3}}{12}$.'
      },
      {
        id: '7-8',
        lessonId: 7,
        number: 8,
        prompt: 'The tangent to the curve $y^2 - xy + 9 = 0$ is vertical when',
        options: ['$y = 0$', '$y = \\pm\\sqrt{3}$', '$y = \\frac{1}{2}$', '$y = \\pm 3$'],
        correctIndex: 3,
        explanation: '$\\frac{dy}{dx} = \\frac{y}{2y - x}$. Tangent is vertical when $2y - x = 0 \\implies x = 2y$. Substituting gives $y^2 - 2y^2 + 9 = 0 \\implies y = \\pm 3$.'
      },
      {
        id: '7-9',
        lessonId: 7,
        number: 9,
        prompt: 'Angle between $y^2 = x$ and $x^2 = y$ at the origin is',
        options: ['$\\tan^{-1}\\frac{3}{4}$', '$\\tan^{-1}\\left(\\frac{4}{3}\\right)$', '$\\frac{\\pi}{2}$', '$\\frac{\\pi}{4}$'],
        correctIndex: 2,
        explanation: 'At $(0,0)$, $y^2 = x$ has the $y$-axis as its tangent and $x^2 = y$ has the $x$-axis as its tangent, so they intersect at $\\frac{\\pi}{2}$.'
      },
      {
        id: '7-10',
        lessonId: 7,
        number: 10,
        prompt: 'The value of the limit $\\lim_{x \\to 0}\\left(\\cot x - \\frac{1}{x}\\right)$ is',
        options: ['$0$', '$1$', '$2$', '$\\infty$'],
        correctIndex: 0,
        explanation: '$\\lim_{x\\to 0}\\frac{x\\cos x - \\sin x}{x\\sin x} = \\lim_{x\\to 0}\\frac{-x\\sin x}{\\sin x + x\\cos x} = \\lim_{x\\to 0}\\frac{-\\sin x - x\\cos x}{2\\cos x - x\\sin x} = 0$.'
      },
      {
        id: '7-11',
        lessonId: 7,
        number: 11,
        prompt: 'The function $\\sin^4 x + \\cos^4 x$ is increasing in the interval',
        options: [
          '$\\left[\\frac{5\\pi}{8}, \\frac{3\\pi}{4}\\right]$',
          '$\\left[\\frac{\\pi}{2}, \\frac{5\\pi}{8}\\right]$',
          '$\\left[\\frac{\\pi}{4}, \\frac{\\pi}{2}\\right]$',
          '$\\left[0, \\frac{\\pi}{4}\\right]$'
        ],
        correctIndex: 2,
        explanation: '$f(x) = 1 - \\frac{1}{2}\\sin^2 2x \\implies f\'(x) = -\\sin 4x$. For $x \\in [\\frac{\\pi}{4}, \\frac{\\pi}{2}]$, $4x \\in [\\pi, 2\\pi]$, so $\\sin 4x \\le 0$ and $f\'(x) \\ge 0$.'
      },
      {
        id: '7-12',
        lessonId: 7,
        number: 12,
        prompt: 'The number given by the Rolle’s theorem for the function $x^3 - 3x^2, x \\in [0, 3]$ is',
        options: ['$1$', '$\\sqrt{2}$', '$\\frac{3}{2}$', '$2$'],
        correctIndex: 3,
        explanation: '$f\'(c) = 3c^2 - 6c = 0 \\implies c = 0$ or $c = 2$. Since $c \\in (0, 3)$, $c = 2$.'
      },
      {
        id: '7-13',
        lessonId: 7,
        number: 13,
        prompt: 'The number given by the Mean value theorem for the function $\\frac{1}{x}, x \\in [1, 9]$ is',
        options: ['$2$', '$2.5$', '$3$', '$3.5$'],
        correctIndex: 2,
        explanation: '$-\\frac{1}{c^2} = \\frac{1/9 - 1}{9 - 1} = -\\frac{1}{9} \\implies c^2 = 9 \\implies c = 3$.'
      },
      {
        id: '7-14',
        lessonId: 7,
        number: 14,
        prompt: 'The minimum value of the function $|3 - x| + 9$ is',
        options: ['$0$', '$3$', '$6$', '$9$'],
        correctIndex: 3,
        explanation: 'Since $|3 - x| \\ge 0$ for all $x \\in \\mathbb{R}$, the minimum value is $0 + 9 = 9$ (attained at $x = 3$).'
      },
      {
        id: '7-15',
        lessonId: 7,
        number: 15,
        prompt: 'The maximum slope of the tangent to the curve $y = e^x\\sin x, x \\in [0, 2\\pi]$ is at',
        options: ['$x = \\frac{\\pi}{4}$', '$x = \\frac{\\pi}{2}$', '$x = \\pi$', '$x = \\frac{3\\pi}{2}$'],
        correctIndex: 1,
        explanation: 'Slope $m(x) = e^x(\\sin x + \\cos x)$. $m\'(x) = 2e^x\\cos x = 0$ at $x = \\frac{\\pi}{2}, \\frac{3\\pi}{2}$, with $m\'\'(\\frac{\\pi}{2}) < 0$, giving local maximum slope at $x = \\frac{\\pi}{2}$.'
      },
      {
        id: '7-16',
        lessonId: 7,
        number: 16,
        prompt: 'The maximum value of the function $x^2 e^{-2x}, x > 0$ is',
        options: ['$\\frac{1}{e}$', '$\\frac{1}{2e}$', '$\\frac{1}{e^2}$', '$\\frac{4}{e^4}$'],
        correctIndex: 2,
        explanation: '$f\'(x) = 2x(1-x)e^{-2x} = 0 \\implies x = 1$. Maximum value is $f(1) = \\frac{1}{e^2}$.'
      },
      {
        id: '7-17',
        lessonId: 7,
        number: 17,
        prompt: 'One of the closest points on the curve $x^2 - y^2 = 4$ to the point $(6, 0)$ is',
        options: ['$(2, 0)$', '$(\\sqrt{5}, 1)$', '$(3, \\sqrt{5})$', '$(\\sqrt{13}, -\\sqrt{3})$'],
        correctIndex: 2,
        explanation: 'Minimizing $D^2 = (x-6)^2 + x^2 - 4$ gives $4x - 12 = 0 \\implies x = 3$ and $y = \\pm\\sqrt{5}$.'
      },
      {
        id: '7-18',
        lessonId: 7,
        number: 18,
        prompt: 'The maximum value of the product of two positive numbers, when their sum of the squares is $200$, is',
        options: ['$100$', '$25\\sqrt{7}$', '$28$', '$24\\sqrt{14}$'],
        correctIndex: 0,
        explanation: 'By AM-GM, $xy \\le \\frac{x^2+y^2}{2} = \\frac{200}{2} = 100$.'
      },
      {
        id: '7-19',
        lessonId: 7,
        number: 19,
        prompt: 'The curve $y = ax^4 + bx^2$ with $ab > 0$',
        options: [
          'has no horizontal tangent',
          'is concave up',
          'is concave down',
          'has no points of inflection'
        ],
        correctIndex: 3,
        explanation: '$y\'\' = 12ax^2 + 2b$. Since $ab > 0$, $a$ and $b$ share the same sign, so $y\'\'$ never changes sign and has no points of inflection.'
      },
      {
        id: '7-20',
        lessonId: 7,
        number: 20,
        prompt: 'The point of inflection of the curve $y = (x - 1)^3$ is',
        options: ['$(0, 0)$', '$(0, 1)$', '$(1, 0)$', '$(1, 1)$'],
        correctIndex: 2,
        explanation: '$y\'\' = 6(x - 1) = 0 \\implies x = 1$ and $y = 0$, so $(1, 0)$ is the point of inflection.'
      }
    ]
  },
  {
    id: 8,
    volume: 2,
    title: 'Differentials and Partial Derivatives',
    shortTitle: 'Partial Derivatives',
    summary: 'Linear approximations, percentage errors, partial derivatives, and Euler’s theorem.',
    questionCount: 15,
    questions: [
      {
        id: '8-1',
        lessonId: 8,
        number: 1,
        prompt: 'A circular template has a radius of $10\\text{ cm}$. The measurement of radius has an approximate error $0.02\\text{ cm}$. Then the percentage error in calculating area of this template is',
        options: ['$0.2\\%$', '$0.4\\%$', '$0.04\\%$', '$0.08\\%$'],
        correctIndex: 1,
        explanation: '$A = \\pi r^2 \\implies \\frac{\\Delta A}{A} \\times 100 = 2\\frac{\\Delta r}{r}\\times 100 = 2\\left(\\frac{0.02}{10}\\right)\\times 100 = 0.4\\%$.'
      },
      {
        id: '8-2',
        lessonId: 8,
        number: 2,
        prompt: 'The percentage error of fifth root of $31$ is approximately how many times the percentage error in $31$?',
        options: ['$\\frac{1}{31}$', '$\\frac{1}{5}$', '$5$', '$31$'],
        correctIndex: 1,
        explanation: 'For $y = x^{1/5}$, $\\frac{dy}{y} = \\frac{1}{5}\\frac{dx}{x}$, so it is $\\frac{1}{5}$ times.'
      },
      {
        id: '8-3',
        lessonId: 8,
        number: 3,
        prompt: 'If $u(x, y) = e^{x^2+y^2}$, then $\\frac{\\partial u}{\\partial x}$ is equal to',
        options: ['$e^{x^2+y^2}$', '$2xu$', '$x^2u$', '$y^2u$'],
        correctIndex: 1,
        explanation: '$\\frac{\\partial u}{\\partial x} = e^{x^2+y^2}\\cdot(2x) = 2xu$.'
      },
      {
        id: '8-4',
        lessonId: 8,
        number: 4,
        prompt: 'If $v(x, y) = \\log(e^x + e^y)$ then $\\frac{\\partial v}{\\partial x} + \\frac{\\partial v}{\\partial y}$ is equal to',
        options: ['$e^x + e^y$', '$\\frac{1}{e^x+e^y}$', '$2$', '$1$'],
        correctIndex: 3,
        explanation: '$\\frac{\\partial v}{\\partial x} + \\frac{\\partial v}{\\partial y} = \\frac{e^x}{e^x+e^y} + \\frac{e^y}{e^x+e^y} = 1$.'
      },
      {
        id: '8-5',
        lessonId: 8,
        number: 5,
        prompt: 'If $w(x, y) = x^y, x > 0$, then $\\frac{\\partial w}{\\partial x}$ is equal to',
        options: ['$x^y\\log x$', '$y\\log x$', '$yx^{y-1}$', '$x\\log y$'],
        correctIndex: 2,
        explanation: 'Differentiating $x^y$ with respect to $x$ while keeping $y$ constant yields $yx^{y-1}$.'
      },
      {
        id: '8-6',
        lessonId: 8,
        number: 6,
        prompt: 'If $f(x, y) = e^{xy}$, then $\\frac{\\partial^2 f}{\\partial x\\partial y}$ is equal to',
        options: ['$xye^{xy}$', '$(1+xy)e^{xy}$', '$(1+y)e^{xy}$', '$(1+x)e^{xy}$'],
        correctIndex: 1,
        explanation: '$\\frac{\\partial f}{\\partial y} = xe^{xy}$. Differentiating w.r.t. $x$ via product rule gives $e^{xy} + xye^{xy} = (1+xy)e^{xy}$.'
      },
      {
        id: '8-7',
        lessonId: 8,
        number: 7,
        prompt: 'If we measure the side of a cube to be $4\\text{ cm}$ with an error of $0.1\\text{ cm}$, then the error in our calculation of the volume is',
        options: ['$0.4\\text{ cu. cm}$', '$0.45\\text{ cu. cm}$', '$2\\text{ cu. cm}$', '$4.8\\text{ cu. cm}$'],
        correctIndex: 3,
        explanation: '$V = x^3 \\implies dV = 3x^2 dx = 3(16)(0.1) = 4.8\\text{ cu. cm}$.'
      },
      {
        id: '8-8',
        lessonId: 8,
        number: 8,
        prompt: 'The change in the surface area $S = 6x^2$ of a cube when the edge length varies from $x_0$ to $x_0 + dx$ is',
        options: ['$12x_0 + dx$', '$12x_0 dx$', '$6x_0 dx$', '$6x_0 + dx$'],
        correctIndex: 1,
        explanation: 'Differential $dS = 12x_0\\,dx$.'
      },
      {
        id: '8-9',
        lessonId: 8,
        number: 9,
        prompt: 'The approximate change in the volume $V$ of a cube of side $x$ metres caused by increasing the side by $1\\%$ is',
        options: ['$0.3\\,x\\,dx\\text{ m}^3$', '$0.03x\\text{ m}^3$', '$0.03x^2\\text{ m}^3$', '$0.03x^3\\text{ m}^3$'],
        correctIndex: 3,
        explanation: '$dV = 3x^2\\,dx = 3x^2(0.01x) = 0.03x^3\\text{ m}^3$.'
      },
      {
        id: '8-10',
        lessonId: 8,
        number: 10,
        prompt: 'If $g(x, y) = 3x^2 - 5y + 2y^2$, $x(t) = e^t$ and $y(t) = \\cos t$, then $\\frac{dg}{dt}$ is equal to',
        options: [
          '$6e^{2t} + 5\\sin t - 4\\cos t\\sin t$',
          '$6e^{2t} - 5\\sin t + 4\\cos t\\sin t$',
          '$3e^{2t} + 5\\sin t + 4\\cos t\\sin t$',
          '$3e^{2t} - 5\\sin t + 4\\cos t\\sin t$'
        ],
        correctIndex: 0,
        explanation: '$\\frac{dg}{dt} = 6x\\frac{dx}{dt} + (-5+4y)\\frac{dy}{dt} = 6e^{2t} + (-5+4\\cos t)(-\\sin t) = 6e^{2t} + 5\\sin t - 4\\cos t\\sin t$.'
      },
      {
        id: '8-11',
        lessonId: 8,
        number: 11,
        prompt: 'If $f(x) = \\frac{x}{x+1}$, then its differential is given by',
        options: [
          '$\\frac{-1}{(x+1)^2}\\,dx$',
          '$\\frac{1}{(x+1)^2}\\,dx$',
          '$\\frac{1}{x+1}\\,dx$',
          '$\\frac{-1}{x+1}\\,dx$'
        ],
        correctIndex: 1,
        explanation: '$f\'(x) = \\frac{(x+1)(1) - x(1)}{(x+1)^2} = \\frac{1}{(x+1)^2}$, so $df = \\frac{1}{(x+1)^2}\\,dx$.'
      },
      {
        id: '8-12',
        lessonId: 8,
        number: 12,
        prompt: 'If $u(x, y) = x^2 + 3xy + y - 2019$, then $\\left.\\frac{\\partial u}{\\partial x}\\right|_{(4, -5)}$ is equal to',
        options: ['$-4$', '$-3$', '$-7$', '$13$'],
        correctIndex: 2,
        explanation: '$\\frac{\\partial u}{\\partial x} = 2x + 3y$. Evaluating at $(4, -5)$ gives $8 - 15 = -7$.'
      },
      {
        id: '8-13',
        lessonId: 8,
        number: 13,
        prompt: 'Linear approximation for $g(x) = \\cos x$ at $x = \\frac{\\pi}{2}$ is',
        options: ['$x + \\frac{\\pi}{2}$', '$-x + \\frac{\\pi}{2}$', '$x - \\frac{\\pi}{2}$', '$-x - \\frac{\\pi}{2}$'],
        correctIndex: 1,
        explanation: '$L(x) = \\cos\\frac{\\pi}{2} - \\sin\\frac{\\pi}{2}\\left(x - \\frac{\\pi}{2}\\right) = -x + \\frac{\\pi}{2}$.'
      },
      {
        id: '8-14',
        lessonId: 8,
        number: 14,
        prompt: 'If $w(x, y, z) = x^2(y-z) + y^2(z-x) + z^2(x-y)$, then $\\frac{\\partial w}{\\partial x} + \\frac{\\partial w}{\\partial y} + \\frac{\\partial w}{\\partial z}$ is',
        options: ['$xy + yz + zx$', '$x(y+z)$', '$y(z+x)$', '$0$'],
        correctIndex: 3,
        explanation: 'By cyclic symmetry of the partial derivatives, all quadratic and cross terms cancel out to $0$.'
      },
      {
        id: '8-15',
        lessonId: 8,
        number: 15,
        prompt: 'If $f(x, y, z) = xy + yz + zx$, then $f_x - f_z$ is equal to',
        options: ['$z - x$', '$y - z$', '$x - z$', '$y - x$'],
        correctIndex: 0,
        explanation: '$f_x = y + z$ and $f_z = y + x$, so $f_x - f_z = z - x$.'
      }
    ]
  },
  {
    id: 9,
    volume: 2,
    title: 'Applications of Integration',
    shortTitle: 'Integration',
    summary: 'Definite integral properties, reduction formulas, Beta/Gamma integrals, areas, and volumes.',
    questionCount: 20,
    questions: [
      {
        id: '9-1',
        lessonId: 9,
        number: 1,
        prompt: 'The value of $\\int_0^{\\frac{2}{3}} \\frac{dx}{\\sqrt{4 - 9x^2}}$ is',
        options: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{2}$', '$\\frac{\\pi}{4}$', '$\\pi$'],
        correctIndex: 0,
        explanation: '$\\frac{1}{3}\\left[\\sin^{-1}\\left(\\frac{3x}{2}\\right)\\right]_0^{2/3} = \\frac{1}{3}\\sin^{-1}(1) = \\frac{\\pi}{6}$.'
      },
      {
        id: '9-2',
        lessonId: 9,
        number: 2,
        prompt: 'The value of $\\int_{-1}^2 |x|\\,dx$ is',
        options: ['$\\frac{1}{2}$', '$\\frac{3}{2}$', '$\\frac{5}{2}$', '$\\frac{7}{2}$'],
        correctIndex: 2,
        explanation: '$\\int_{-1}^0 (-x)\\,dx + \\int_0^2 x\\,dx = \\frac{1}{2} + 2 = \\frac{5}{2}$.'
      },
      {
        id: '9-3',
        lessonId: 9,
        number: 3,
        prompt: 'For any value of $n \\in \\mathbb{Z}$, $\\int_0^\\pi e^{\\cos^2 x}\\cos^3[(2n+1)x]\\,dx$ is',
        options: ['$\\frac{\\pi}{2}$', '$\\pi$', '$0$', '$2$'],
        correctIndex: 2,
        explanation: 'Under $x \\to \\pi - x$, $\\cos^2(\\pi-x) = \\cos^2 x$ while $\\cos^3[(2n+1)(\\pi-x)] = -\\cos^3[(2n+1)x]$, so $I = -I \\implies I = 0$.'
      },
      {
        id: '9-4',
        lessonId: 9,
        number: 4,
        prompt: 'The value of $\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}} \\sin^2 x \\cos x\\,dx$ is',
        options: ['$\\frac{3}{2}$', '$\\frac{1}{2}$', '$0$', '$\\frac{2}{3}$'],
        correctIndex: 3,
        explanation: 'Even integrand: $2\\int_0^{\\pi/2}\\sin^2 x\\cos x\\,dx = 2\\left[\\frac{\\sin^3 x}{3}\\right]_0^{\\pi/2} = \\frac{2}{3}$.'
      },
      {
        id: '9-5',
        lessonId: 9,
        number: 5,
        prompt: 'The value of $\\int_{-4}^4 \\left[\\tan^{-1}\\left(\\frac{x^2}{x^4+1}\\right) + \\tan^{-1}\\left(\\frac{x^4+1}{x^2}\\right)\\right]\\,dx$ is',
        options: ['$\\pi$', '$2\\pi$', '$3\\pi$', '$4\\pi$'],
        correctIndex: 3,
        explanation: 'Since $\\tan^{-1}(t) + \\tan^{-1}\\left(\\frac{1}{t}\\right) = \\frac{\\pi}{2}$ for $t > 0$, the integral equals $\\int_{-4}^4 \\frac{\\pi}{2}\\,dx = 4\\pi$.'
      },
      {
        id: '9-6',
        lessonId: 9,
        number: 6,
        prompt: 'The value of $\\int_{-\\frac{\\pi}{4}}^{\\frac{\\pi}{4}} \\left(\\frac{2x^7 - 3x^5 + 7x^3 - x + 1}{\\cos^2 x}\\right)\\,dx$ is',
        options: ['$4$', '$3$', '$2$', '$0$'],
        correctIndex: 2,
        explanation: 'All odd-degree numerator terms integrate to $0$ over $[-\\frac{\\pi}{4}, \\frac{\\pi}{4}]$, leaving $2\\int_0^{\\pi/4} \\sec^2 x\\,dx = 2[\\tan x]_0^{\\pi/4} = 2$.'
      },
      {
        id: '9-7',
        lessonId: 9,
        number: 7,
        prompt: 'If $f(x) = \\int_0^x t\\cos t\\,dt$, then $\\frac{df}{dx} =$',
        options: ['$\\cos x - x\\sin x$', '$\\sin x + x\\cos x$', '$x\\cos x$', '$x\\sin x$'],
        correctIndex: 2,
        explanation: 'By the Fundamental Theorem of Calculus, $\\frac{d}{dx}\\int_0^x t\\cos t\\,dt = x\\cos x$.'
      },
      {
        id: '9-8',
        lessonId: 9,
        number: 8,
        prompt: 'The area between $y^2 = 4x$ and its latus rectum is',
        options: ['$\\frac{2}{3}$', '$\\frac{4}{3}$', '$\\frac{8}{3}$', '$\\frac{5}{3}$'],
        correctIndex: 2,
        explanation: 'Here $a = 1$. Area $= 2\\int_0^1 2\\sqrt{x}\\,dx = 4\\left[\\frac{2}{3}x^{3/2}\\right]_0^1 = \\frac{8}{3}$.'
      },
      {
        id: '9-9',
        lessonId: 9,
        number: 9,
        prompt: 'The value of $\\int_0^1 x(1-x)^{99}\\,dx$ is',
        options: ['$\\frac{1}{11000}$', '$\\frac{1}{10100}$', '$\\frac{1}{10010}$', '$\\frac{1}{10001}$'],
        correctIndex: 1,
        explanation: 'Replacing $x$ by $1-x$ gives $\\int_0^1 (1-x)x^{99}\\,dx = \\frac{1}{100} - \\frac{1}{101} = \\frac{1}{10100}$.'
      },
      {
        id: '9-10',
        lessonId: 9,
        number: 10,
        prompt: 'The value of $\\int_0^\\pi \\frac{dx}{1 + 5^{\\cos x}}$ is',
        options: ['$\\frac{\\pi}{2}$', '$\\pi$', '$\\frac{3\\pi}{2}$', '$2\\pi$'],
        correctIndex: 0,
        explanation: 'Adding $I(x)$ and $I(\\pi - x)$ gives $2I = \\int_0^\\pi 1\\,dx = \\pi \\implies I = \\frac{\\pi}{2}$.'
      },
      {
        id: '9-11',
        lessonId: 9,
        number: 11,
        prompt: 'If $\\frac{\\Gamma(n+2)}{\\Gamma(n)} = 90$ then $n$ is',
        options: ['$10$', '$5$', '$8$', '$9$'],
        correctIndex: 3,
        explanation: '$\\frac{(n+1)n\\Gamma(n)}{\\Gamma(n)} = 90 \\implies n(n+1) = 9 \\times 10 \\implies n = 9$.'
      },
      {
        id: '9-12',
        lessonId: 9,
        number: 12,
        prompt: 'The value of $\\int_0^{\\frac{\\pi}{6}} \\cos^3 3x\\,dx$ is',
        options: ['$\\frac{2}{3}$', '$\\frac{2}{9}$', '$\\frac{1}{9}$', '$\\frac{1}{3}$'],
        correctIndex: 1,
        explanation: 'Substituting $u = 3x$ gives $\\frac{1}{3}\\int_0^{\\pi/2}\\cos^3 u\\,du = \\frac{1}{3}\\cdot\\frac{2}{3} = \\frac{2}{9}$.'
      },
      {
        id: '9-13',
        lessonId: 9,
        number: 13,
        prompt: 'The value of $\\int_0^\\pi \\sin^4 x\\,dx$ is',
        options: ['$\\frac{3\\pi}{10}$', '$\\frac{3\\pi}{8}$', '$\\frac{3\\pi}{4}$', '$\\frac{3\\pi}{2}$'],
        correctIndex: 1,
        explanation: '$2\\int_0^{\\pi/2}\\sin^4 x\\,dx = 2\\cdot\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{8}$.'
      },
      {
        id: '9-14',
        lessonId: 9,
        number: 14,
        prompt: 'The value of $\\int_0^\\infty e^{-3x}x^2\\,dx$ is',
        options: ['$\\frac{7}{27}$', '$\\frac{5}{27}$', '$\\frac{4}{27}$', '$\\frac{2}{27}$'],
        correctIndex: 3,
        explanation: 'Using $\\int_0^\\infty e^{-ax}x^n\\,dx = \\frac{n!}{a^{n+1}}$, we get $\\frac{2!}{3^3} = \\frac{2}{27}$.'
      },
      {
        id: '9-15',
        lessonId: 9,
        number: 15,
        prompt: 'If $\\int_0^a \\frac{1}{4+x^2}\\,dx = \\frac{\\pi}{8}$ then $a$ is',
        options: ['$4$', '$1$', '$3$', '$2$'],
        correctIndex: 3,
        explanation: '$\\frac{1}{2}\\tan^{-1}\\left(\\frac{a}{2}\\right) = \\frac{\\pi}{8} \\implies \\frac{a}{2} = \\tan\\frac{\\pi}{4} = 1 \\implies a = 2$.'
      },
      {
        id: '9-16',
        lessonId: 9,
        number: 16,
        prompt: 'The volume of solid of revolution of the region bounded by $y^2 = x(a - x)$ about $x$-axis is',
        options: ['$\\pi a^3$', '$\\frac{\\pi a^3}{4}$', '$\\frac{\\pi a^3}{5}$', '$\\frac{\\pi a^3}{6}$'],
        correctIndex: 3,
        explanation: '$V = \\pi\\int_0^a x(a-x)\\,dx = \\pi\\left[\\frac{ax^2}{2} - \\frac{x^3}{3}\\right]_0^a = \\frac{\\pi a^3}{6}$.'
      },
      {
        id: '9-17',
        lessonId: 9,
        number: 17,
        prompt: 'If $f(x) = \\int_1^x \\frac{e^{\\sin u}}{u}\\,du, x > 1$ and $\\int_1^3 \\frac{e^{\\sin x^2}}{x}\\,dx = \\frac{1}{2}[f(a) - f(1)]$, then one of the possible values of $a$ is',
        options: ['$3$', '$6$', '$9$', '$5$'],
        correctIndex: 2,
        explanation: 'Substituting $u = x^2$ gives $\\frac{dx}{x} = \\frac{du}{2u}$ with limits $1$ to $9$, so $\\frac{1}{2}[f(9) - f(1)] \\implies a = 9$.'
      },
      {
        id: '9-18',
        lessonId: 9,
        number: 18,
        prompt: 'The value of $\\int_0^1 (\\sin^{-1} x)^2\\,dx$ is',
        options: [
          '$\\frac{\\pi^2}{4} - 1$',
          '$\\frac{\\pi^2}{4} + 2$',
          '$\\frac{\\pi^2}{4} + 1$',
          '$\\frac{\\pi^2}{4} - 2$'
        ],
        correctIndex: 3,
        explanation: 'Let $x = \\sin\\theta$. Integrating $\\int_0^{\\pi/2}\\theta^2\\cos\\theta\\,d\\theta$ by parts twice yields $\\frac{\\pi^2}{4} - 2$.'
      },
      {
        id: '9-19',
        lessonId: 9,
        number: 19,
        prompt: 'The value of $\\int_0^a (\\sqrt{a^2 - x^2})^3\\,dx$ is',
        options: ['$\\frac{\\pi a^3}{16}$', '$\\frac{3\\pi a^4}{16}$', '$\\frac{3\\pi a^2}{8}$', '$\\frac{3\\pi a^4}{8}$'],
        correctIndex: 1,
        explanation: 'Let $x = a\\sin\\theta$. The integral becomes $a^4\\int_0^{\\pi/2}\\cos^4\\theta\\,d\\theta = a^4\\cdot\\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi a^4}{16}$.'
      },
      {
        id: '9-20',
        lessonId: 9,
        number: 20,
        prompt: 'If $\\int_0^x f(t)\\,dt = x + \\int_x^1 t f(t)\\,dt$, then the value of $f(1)$ is',
        options: ['$\\frac{1}{2}$', '$2$', '$1$', '$\\frac{3}{4}$'],
        correctIndex: 0,
        explanation: 'Differentiating both sides w.r.t. $x$ gives $f(x) = 1 - x f(x) \\implies f(x) = \\frac{1}{1+x}$, so $f(1) = \\frac{1}{2}$.'
      }
    ]
  },
  {
    id: 10,
    volume: 2,
    title: 'Ordinary Differential Equations',
    shortTitle: 'Differential Equations',
    summary: 'Order and degree, variable separable, linear ODEs, integrating factors, and growth/decay.',
    questionCount: 25,
    questions: [
      {
        id: '10-1',
        lessonId: 10,
        number: 1,
        prompt: 'The order and degree of the differential equation $\\frac{d^2y}{dx^2} + \\left(\\frac{dy}{dx}\\right)^{\\frac{1}{3}} + x^{\\frac{1}{4}} = 0$ are',
        options: ['$2, 3$', '$3, 3$', '$2, 6$', '$2, 4$'],
        correctIndex: 0,
        explanation: 'Cubing $\\frac{d^2y}{dx^2} + x^{1/4} = -\\left(\\frac{dy}{dx}\\right)^{1/3}$ eliminates fractional powers of derivatives, giving order $2$ and degree $3$.'
      },
      {
        id: '10-2',
        lessonId: 10,
        number: 2,
        prompt: 'The differential equation representing the family of curves $y = A\\cos(x + B)$, where $A$ and $B$ are parameters, is',
        options: [
          '$\\frac{d^2y}{dx^2} - y = 0$',
          '$\\frac{d^2y}{dx^2} + y = 0$',
          '$\\frac{d^2y}{dx^2} = 0$',
          '$\\frac{d^2x}{dy^2} = 0$'
        ],
        correctIndex: 1,
        explanation: 'Differentiating twice gives $\\frac{d^2y}{dx^2} = -A\\cos(x+B) = -y$, so $\\frac{d^2y}{dx^2} + y = 0$.'
      },
      {
        id: '10-3',
        lessonId: 10,
        number: 3,
        prompt: 'The order and degree of the differential equation $\\sqrt{\\sin x}(dx + dy) = \\cos x(dx - dy)$ is',
        options: ['$1, 2$', '$2, 2$', '$1, 1$', '$2, 1$'],
        correctIndex: 2,
        explanation: 'Rearranging gives $(\\sqrt{\\sin x} + \\cos x)\\frac{dy}{dx} = \\cos x - \\sqrt{\\sin x}$, which has order $1$ and degree $1$.'
      },
      {
        id: '10-4',
        lessonId: 10,
        number: 4,
        prompt: 'The order of the differential equation of all circles with centre at $(h, k)$ and radius $a$ is',
        options: ['$2$', '$3$', '$4$', '$1$'],
        correctIndex: 1,
        explanation: 'There are three independent arbitrary constants ($h, k, a$), so the differential equation has order $3$.'
      },
      {
        id: '10-5',
        lessonId: 10,
        number: 5,
        prompt: 'The differential equation of the family of curves $y = Ae^x + Be^{-x}$, where $A$ and $B$ are arbitrary constants is',
        options: [
          '$\\frac{d^2y}{dx^2} + y = 0$',
          '$\\frac{d^2y}{dx^2} - y = 0$',
          '$\\frac{dy}{dx} + y = 0$',
          '$\\frac{dy}{dx} - y = 0$'
        ],
        correctIndex: 1,
        explanation: '$\\frac{d^2y}{dx^2} = Ae^x + Be^{-x} = y \\implies \\frac{d^2y}{dx^2} - y = 0$.'
      },
      {
        id: '10-6',
        lessonId: 10,
        number: 6,
        prompt: 'The general solution of the differential equation $\\frac{dy}{dx} = \\frac{y}{x}$ is',
        options: ['$xy = k$', '$y = k\\log x$', '$y = kx$', '$\\log y = kx$'],
        correctIndex: 2,
        explanation: '$\\frac{dy}{y} = \\frac{dx}{x} \\implies \\log y = \\log x + \\log k \\implies y = kx$.'
      },
      {
        id: '10-7',
        lessonId: 10,
        number: 7,
        prompt: 'The solution of the differential equation $2x\\frac{dy}{dx} - y = 3$ represents',
        options: ['straight lines', 'circles', 'parabola', 'ellipse'],
        correctIndex: 2,
        explanation: 'Separating variables gives $\\frac{2dy}{y+3} = \\frac{dx}{x} \\implies (y+3)^2 = cx$, which represents a family of parabolas.'
      },
      {
        id: '10-8',
        lessonId: 10,
        number: 8,
        prompt: 'The solution of $\\frac{dy}{dx} + p(x)y = 0$ is',
        options: [
          '$y = ce^{\\int p\\,dx}$',
          '$y = ce^{-\\int p\\,dx}$',
          '$x = ce^{-\\int p\\,dy}$',
          '$x = ce^{\\int p\\,dy}$'
        ],
        correctIndex: 1,
        explanation: '$\\int \\frac{dy}{y} = -\\int p(x)\\,dx \\implies y = ce^{-\\int p\\,dx}$.'
      },
      {
        id: '10-9',
        lessonId: 10,
        number: 9,
        prompt: 'The integrating factor of the differential equation $\\frac{dy}{dx} + y = \\frac{1+y}{x}$ is',
        options: ['$\\frac{x}{e^x}$', '$\\frac{e^x}{x}$', '$xe^x$', '$e^x$'],
        correctIndex: 1,
        explanation: 'Rewriting as $\\frac{dy}{dx} + \\left(1 - \\frac{1}{x}\\right)y = \\frac{1}{x}$, the integrating factor is $e^{\\int (1 - 1/x)\\,dx} = e^{x - \\ln x} = \\frac{e^x}{x}$.'
      },
      {
        id: '10-10',
        lessonId: 10,
        number: 10,
        prompt: 'The integrating factor of the differential equation $\\frac{dy}{dx} + P(x)y = Q(x)$ is $x$, then $P(x)$ is',
        options: ['$x$', '$\\frac{x^2}{2}$', '$\\frac{1}{x}$', '$\\frac{1}{x^2}$'],
        correctIndex: 2,
        explanation: '$e^{\\int P(x)\\,dx} = x \\implies \\int P(x)\\,dx = \\ln x \\implies P(x) = \\frac{1}{x}$.'
      },
      {
        id: '10-11',
        lessonId: 10,
        number: 11,
        prompt: 'The degree of the differential equation $y(x) = 1 + \\frac{dy}{dx} + \\frac{1}{1\\cdot 2}\\left(\\frac{dy}{dx}\\right)^2 + \\frac{1}{1\\cdot 2\\cdot 3}\\left(\\frac{dy}{dx}\\right)^3 + \\cdots$ is',
        options: ['$2$', '$3$', '$1$', '$4$'],
        correctIndex: 2,
        explanation: 'The series equals $e^{dy/dx}$, so $\\frac{dy}{dx} = \\ln y(x)$, which has degree $1$.'
      },
      {
        id: '10-12',
        lessonId: 10,
        number: 12,
        prompt: 'If $p$ and $q$ are the order and degree of the differential equation $y\\frac{dy}{dx} + x^3\\left(\\frac{d^2y}{dx^2}\\right) + xy = \\cos x$, then',
        options: ['$p < q$', '$p = q$', '$p > q$', '$p$ exists and $q$ does not exist'],
        correctIndex: 2,
        explanation: 'The highest derivative is $\\frac{d^2y}{dx^2}$ with exponent $1$, so $p = 2, q = 1$, hence $p > q$.'
      },
      {
        id: '10-13',
        lessonId: 10,
        number: 13,
        prompt: 'The solution of the differential equation $\\frac{dy}{dx} + \\frac{1}{\\sqrt{1-x^2}} = 0$ is',
        options: [
          '$y + \\sin^{-1} x = c$',
          '$x + \\sin^{-1} y = 0$',
          '$y^2 + 2\\sin^{-1} x = C$',
          '$x^2 + 2\\sin^{-1} y = 0$'
        ],
        correctIndex: 0,
        explanation: 'Integrating directly gives $y + \\sin^{-1} x = c$.'
      },
      {
        id: '10-14',
        lessonId: 10,
        number: 14,
        prompt: 'The solution of the differential equation $\\frac{dy}{dx} = 2xy$ is',
        options: [
          '$y = Ce^{x^2}$',
          '$y = 2x^2 + C$',
          '$y^2 + 2\\sin^{-1} x = C$',
          '$y = x^2 + C$'
        ],
        correctIndex: 0,
        explanation: '$\\frac{dy}{y} = 2x\\,dx \\implies \\ln y = x^2 + C_1 \\implies y = Ce^{x^2}$.'
      },
      {
        id: '10-15',
        lessonId: 10,
        number: 15,
        prompt: 'The general solution of the differential equation $\\log\\left(\\frac{dy}{dx}\\right) = x + y$ is',
        options: [
          '$e^x + e^y = C$',
          '$e^x + e^{-y} = C$',
          '$y = Ce^{-x^2} + C$',
          '$e^{-x} + e^{-y} = C$'
        ],
        correctIndex: 1,
        explanation: '$\\frac{dy}{dx} = e^x e^y \\implies e^{-y}\\,dy = e^x\\,dx \\implies -e^{-y} = e^x - C \\implies e^x + e^{-y} = C$.'
      },
      {
        id: '10-16',
        lessonId: 10,
        number: 16,
        prompt: 'The solution of $\\frac{dy}{dx} = 2^{y-x}$ is',
        options: [
          '$2^x + 2^y = C$',
          '$2^{-x} - 2^{-y} = C$',
          '$e^{-x} + e^y = C$',
          '$e^{-x} + e^{-y} = C$'
        ],
        correctIndex: 1,
        explanation: '$2^{-y}\\,dy = 2^{-x}\\,dx \\implies -\\frac{2^{-y}}{\\ln 2} = -\\frac{2^{-x}}{\\ln 2} + C_1 \\implies 2^{-x} - 2^{-y} = C$.'
      },
      {
        id: '10-17',
        lessonId: 10,
        number: 17,
        prompt: 'The solution of the differential equation $\\frac{dy}{dx} = \\frac{y}{x} + \\frac{\\phi\\left(\\frac{y}{x}\\right)}{\\phi\'\\left(\\frac{y}{x}\\right)}$ is',
        options: [
          '$x\\phi\\left(\\frac{y}{x}\\right) = k$',
          '$\\phi\\left(\\frac{y}{x}\\right) = kx$',
          '$y\\phi\\left(\\frac{y}{x}\\right) = k$',
          '$\\phi\\left(\\frac{y}{x}\\right) = ky$'
        ],
        correctIndex: 1,
        explanation: 'Putting $y = vx$ gives $x\\frac{dv}{dx} = \\frac{\\phi(v)}{\\phi\'(v)} \\implies \\ln|\\phi(v)| = \\ln|kx| \\implies \\phi\\left(\\frac{y}{x}\\right) = kx$.'
      },
      {
        id: '10-18',
        lessonId: 10,
        number: 18,
        prompt: 'If $\\sin x$ is the integrating factor of the linear differential equation $\\frac{dy}{dx} + Py = Q$, then $P$ is',
        options: ['$\\log\\sin x$', '$\\cos x$', '$\\tan x$', '$\\cot x$'],
        correctIndex: 3,
        explanation: '$e^{\\int P\\,dx} = \\sin x \\implies \\int P\\,dx = \\ln\\sin x \\implies P = \\frac{\\cos x}{\\sin x} = \\cot x$.'
      },
      {
        id: '10-19',
        lessonId: 10,
        number: 19,
        prompt: 'The number of arbitrary constants in the general solution of order $n$ and $n+1$ are respectively',
        options: ['$n - 1, n$', '$n, n + 1$', '$n + 1, n + 2$', '$n + 1, n$'],
        correctIndex: 1,
        explanation: 'The general solution of an $n$-th order ODE contains $n$ independent arbitrary constants.'
      },
      {
        id: '10-20',
        lessonId: 10,
        number: 20,
        prompt: 'The number of arbitrary constants in the particular solution of a differential equation of third order is',
        options: ['$3$', '$2$', '$1$', '$0$'],
        correctIndex: 3,
        explanation: 'A particular solution has all arbitrary constants evaluated, so it contains $0$ arbitrary constants.'
      },
      {
        id: '10-21',
        lessonId: 10,
        number: 21,
        prompt: 'Integrating factor of the differential equation $\\frac{dy}{dx} = \\frac{x+y+1}{x+1}$ is',
        options: ['$\\frac{1}{x+1}$', '$x+1$', '$\\frac{1}{\\sqrt{x+1}}$', '$\\sqrt{x+1}$'],
        correctIndex: 0,
        explanation: '$\\frac{dy}{dx} - \\frac{1}{x+1}y = 1 \\implies \\text{IF} = e^{-\\int \\frac{dx}{x+1}} = \\frac{1}{x+1}$.'
      },
      {
        id: '10-22',
        lessonId: 10,
        number: 22,
        prompt: 'The population $P$ in any year $t$ is such that the rate of increase in the population is proportional to the population. Then',
        options: ['$P = Ce^{kt}$', '$P = Ce^{-kt}$', '$P = Ckt$', '$P = C$'],
        correctIndex: 0,
        explanation: '$\\frac{dP}{dt} = kP$ with $k > 0$ integrates to $P = Ce^{kt}$.'
      },
      {
        id: '10-23',
        lessonId: 10,
        number: 23,
        prompt: '$P$ is the amount of certain substance left after time $t$. If the rate of evaporation of the substance is proportional to the amount remaining, then',
        options: ['$P = Ce^{kt}$', '$P = Ce^{-kt}$', '$P = Ckt$', '$Pt = C$'],
        correctIndex: 1,
        explanation: 'Evaporation means decrease: $\\frac{dP}{dt} = -kP \\implies P = Ce^{-kt}$.'
      },
      {
        id: '10-24',
        lessonId: 10,
        number: 24,
        prompt: 'If the solution of the differential equation $\\frac{dy}{dx} = \\frac{ax+3}{2y+f}$ represents a circle, then the value of $a$ is',
        options: ['$2$', '$-2$', '$1$', '$-1$'],
        correctIndex: 1,
        explanation: 'Integrating gives $y^2 + fy = \\frac{a}{2}x^2 + 3x + c$. For a circle, coefficients of $x^2$ and $y^2$ must match: $-\\frac{a}{2} = 1 \\implies a = -2$.'
      },
      {
        id: '10-25',
        lessonId: 10,
        number: 25,
        prompt: 'The slope at any point of a curve $y = f(x)$ is given by $\\frac{dy}{dx} = 3x^2$ and it passes through $(-1, 1)$. Then the equation of the curve is',
        options: ['$y = x^3 + 2$', '$y = 3x^2 + 4$', '$y = 3x^3 + 4$', '$y = x^3 + 5$'],
        correctIndex: 0,
        explanation: '$y = x^3 + C$. Passing through $(-1, 1)$ gives $1 = -1 + C \\implies C = 2$, so $y = x^3 + 2$.'
      }
    ]
  },
  {
    id: 11,
    volume: 2,
    title: 'Probability Distributions',
    shortTitle: 'Probability',
    summary: 'Random variables, PMF, PDF, expectation, variance, Bernoulli and Binomial distributions.',
    questionCount: 20,
    questions: [
      {
        id: '11-1',
        lessonId: 11,
        number: 1,
        prompt: 'Let $X$ be random variable with probability density function $f(x) = \\begin{cases} \\frac{2}{x^3} & x \\ge 1 \\\\ 0 & x < 1 \\end{cases}$. Which of the following statement is correct?',
        options: [
          'both mean and variance exist',
          'mean exists but variance does not exist',
          'both mean and variance do not exist',
          'variance exists but mean does not exist'
        ],
        correctIndex: 1,
        explanation: '$E(X) = \\int_1^\\infty \\frac{2}{x^2}\\,dx = 2$ (finite), while $E(X^2) = \\int_1^\\infty \\frac{2}{x}\\,dx = \\infty$, so variance does not exist.'
      },
      {
        id: '11-2',
        lessonId: 11,
        number: 2,
        prompt: 'A rod of length $2l$ is broken into two pieces at random. The probability density function of the shorter of the two pieces is $f(x) = \\begin{cases} \\frac{1}{l} & 0 < x < l \\\\ 0 & l \\le x < 2l \\end{cases}$. The mean and variance of the shorter of the two pieces are respectively',
        options: [
          '$\\frac{l}{2}, \\frac{l^2}{3}$',
          '$\\frac{l}{2}, \\frac{l^2}{6}$',
          '$l, \\frac{l^2}{12}$',
          '$\\frac{l}{2}, \\frac{l^2}{12}$'
        ],
        correctIndex: 3,
        explanation: 'For uniform distribution on $(0, l)$, mean $= \\frac{l}{2}$ and variance $= \\frac{l^2}{12}$.'
      },
      {
        id: '11-3',
        lessonId: 11,
        number: 3,
        prompt: 'Consider a game where the player tosses a six-sided fair die. If the face that comes up is $6$ the player wins ₹$36$, otherwise he loses ₹$k^2$, where $k$ is the face that comes up $k = \\{1, 2, 3, 4, 5\\}$. The expected amount to win at this game in ₹ is',
        options: ['$\\frac{19}{6}$', '$-\\frac{19}{6}$', '$\\frac{3}{2}$', '$-\\frac{3}{2}$'],
        correctIndex: 1,
        explanation: '$E(X) = \\frac{1}{6}(36 - 1 - 4 - 9 - 16 - 25) = \\frac{36 - 55}{6} = -\\frac{19}{6}$.'
      },
      {
        id: '11-4',
        lessonId: 11,
        number: 4,
        prompt: 'A pair of dice numbered $1, 2, 3, 4, 5, 6$ of a six-sided die and $1, 2, 3, 4$ of a four-sided die is rolled and the sum is determined. Let the random variable $X$ denote this sum. Then the number of elements in the inverse image of $7$ is',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 3,
        explanation: 'Outcomes summing to $7$ are $(6,1), (5,2), (4,3), (3,4)$ — $4$ elements.'
      },
      {
        id: '11-5',
        lessonId: 11,
        number: 5,
        prompt: 'A random variable $X$ has binomial distribution with $n = 25$ and $p = 0.8$ then standard deviation of $X$ is',
        options: ['$6$', '$4$', '$3$', '$2$'],
        correctIndex: 3,
        explanation: '$\\sigma = \\sqrt{npq} = \\sqrt{25 \\times 0.8 \\times 0.2} = \\sqrt{4} = 2$.'
      },
      {
        id: '11-6',
        lessonId: 11,
        number: 6,
        prompt: 'Let $X$ represent the difference between the number of heads and the number of tails obtained when a coin is tossed $n$ times. Then the possible values of $X$ are',
        options: [
          '$i + 2n, i = 0, 1, 2, \\dots, n$',
          '$2i - n, i = 0, 1, 2, \\dots, n$',
          '$n - i, i = 0, 2, \\dots, n$',
          '$2i + 2n, i = 0, 1, 2, \\dots, n$'
        ],
        correctIndex: 1,
        explanation: 'If $i$ heads occur, there are $n - i$ tails, so $X = i - (n - i) = 2i - n$.'
      },
      {
        id: '11-7',
        lessonId: 11,
        number: 7,
        prompt: 'If the function $f(x) = \\frac{1}{12}$ for $a < x < b$, represents a probability density function of a continuous random variable $X$, then which of the following cannot be the value of $a$ and $b$?',
        options: ['$0$ and $12$', '$5$ and $17$', '$7$ and $19$', '$16$ and $24$'],
        correctIndex: 3,
        explanation: 'Total probability $\\int_a^b \\frac{1}{12}\\,dx = 1 \\implies b - a = 12$. For $16$ and $24$, $24 - 16 = 8 \\neq 12$.'
      },
      {
        id: '11-8',
        lessonId: 11,
        number: 8,
        prompt: 'Four buses carrying $160$ students from the same school arrive at a football stadium. The buses carry, respectively, $42, 36, 34$, and $48$ students. One of the students is randomly selected. Let $X$ denote the number of students that were on the bus carrying the randomly selected student. One of the $4$ bus drivers is also randomly selected. Let $Y$ denote the number of students on that bus. Then $E[X]$ and $E[Y]$ respectively are',
        options: ['$50, 40$', '$40, 50$', '$40.75, 40$', '$41, 41$'],
        correctIndex: 2,
        explanation: '$E[X] = \\frac{42^2+36^2+34^2+48^2}{160} = \\frac{6520}{160} = 40.75$, and $E[Y] = \\frac{42+36+34+48}{4} = 40$.'
      },
      {
        id: '11-9',
        lessonId: 11,
        number: 9,
        prompt: 'Two coins are to be flipped. The first coin will land on heads with probability $0.6$, the second with probability $0.5$. Assume that the results of the flips are independent, and let $X$ equal the total number of heads that result. The value of $E[X]$ is',
        options: ['$0.11$', '$1.1$', '$11$', '$1$'],
        correctIndex: 1,
        explanation: 'By linearity of expectation, $E[X] = 0.6 + 0.5 = 1.1$.'
      },
      {
        id: '11-10',
        lessonId: 11,
        number: 10,
        prompt: 'On a multiple-choice exam with $3$ possible distractors for each of the $5$ questions, the probability that a student will get $4$ or more correct answers just by guessing is',
        options: ['$\\frac{11}{243}$', '$\\frac{3}{8}$', '$\\frac{1}{243}$', '$\\frac{5}{243}$'],
        correctIndex: 0,
        explanation: 'With $p = \\frac{1}{3}, q = \\frac{2}{3}, n = 5$: $P(X \\ge 4) = \\binom{5}{4}\\left(\\frac{1}{3}\\right)^4\\left(\\frac{2}{3}\\right) + \\left(\\frac{1}{3}\\right)^5 = \\frac{11}{243}$.'
      },
      {
        id: '11-11',
        lessonId: 11,
        number: 11,
        prompt: 'If $P(X = 0) = 1 - P(X = 1)$. If $E[X] = 3\\operatorname{Var}(X)$, then $P(X = 0)$ is',
        options: ['$\\frac{2}{3}$', '$\\frac{2}{5}$', '$\\frac{1}{5}$', '$\\frac{1}{3}$'],
        correctIndex: 3,
        explanation: 'For a Bernoulli variable, $E[X] = p$ and $\\operatorname{Var}(X) = pq$. Then $p = 3pq \\implies q = P(X=0) = \\frac{1}{3}$.'
      },
      {
        id: '11-12',
        lessonId: 11,
        number: 12,
        prompt: 'If $X$ is a binomial random variable with expected value $6$ and variance $2.4$, then $P(X = 5)$ is',
        options: [
          '$\\binom{10}{5}\\left(\\frac{3}{5}\\right)^6\\left(\\frac{2}{5}\\right)^4$',
          '$\\binom{10}{5}\\left(\\frac{3}{5}\\right)^{10}$',
          '$\\binom{10}{5}\\left(\\frac{3}{5}\\right)^4\\left(\\frac{2}{5}\\right)^6$',
          '$\\binom{10}{5}\\left(\\frac{3}{5}\\right)^5\\left(\\frac{2}{5}\\right)^5$'
        ],
        correctIndex: 3,
        explanation: '$np = 6, npq = 2.4 \\implies q = 0.4 = \\frac{2}{5}, p = \\frac{3}{5}, n = 10$. Thus $P(X=5) = \\binom{10}{5}\\left(\\frac{3}{5}\\right)^5\\left(\\frac{2}{5}\\right)^5$.'
      },
      {
        id: '11-13',
        lessonId: 11,
        number: 13,
        prompt: 'The random variable $X$ has the probability density function $f(x) = \\begin{cases} ax + b & 0 < x < 1 \\\\ 0 & \\text{otherwise} \\end{cases}$ and $E(X) = \\frac{7}{12}$, then $a$ and $b$ are respectively',
        options: ['$1$ and $\\frac{1}{2}$', '$\\frac{1}{2}$ and $1$', '$2$ and $1$', '$1$ and $2$'],
        correctIndex: 0,
        explanation: '$\\frac{a}{2} + b = 1$ and $\\frac{a}{3} + \\frac{b}{2} = \\frac{7}{12}$. Solving gives $a = 1$ and $b = \\frac{1}{2}$.'
      },
      {
        id: '11-14',
        lessonId: 11,
        number: 14,
        prompt: 'Suppose that $X$ takes on one of the values $0, 1$, and $2$. If for some constant $k$, $P(X = i) = k P(X = i - 1)$ for $i = 1, 2$ and $P(X = 0) = \\frac{1}{7}$, then the value of $k$ is',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 1,
        explanation: '$\\frac{1}{7}(1 + k + k^2) = 1 \\implies k^2 + k - 6 = 0 \\implies k = 2$ (since $k \\ge 0$).'
      },
      {
        id: '11-15',
        lessonId: 11,
        number: 15,
        prompt: 'Which of the following is a discrete random variable? I. The number of cars crossing a particular signal in a day. II. The number of customers in a queue to buy train tickets at a moment. III. The time taken to complete a telephone call.',
        options: ['I and II', 'II only', 'III only', 'II and III'],
        correctIndex: 0,
        explanation: 'Counts (I and II) are discrete; time (III) is continuous.'
      },
      {
        id: '11-16',
        lessonId: 11,
        number: 16,
        prompt: 'If $f(x) = \\begin{cases} 2x & 0 \\le x \\le a \\\\ 0 & \\text{otherwise} \\end{cases}$ is a probability density function of a random variable, then the value of $a$ is',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 0,
        explanation: '$\\int_0^a 2x\\,dx = a^2 = 1 \\implies a = 1$.'
      },
      {
        id: '11-17',
        lessonId: 11,
        number: 17,
        prompt: 'The probability mass function of a random variable is defined as below. The $E(X)$ is equal to',
        table: {
          headers: ['$x$', '$-2$', '$-1$', '$0$', '$1$', '$2$'],
          rows: [['$f(x)$', '$k$', '$2k$', '$3k$', '$4k$', '$5k$']]
        },
        options: ['$\\frac{1}{15}$', '$\\frac{1}{10}$', '$\\frac{1}{3}$', '$\\frac{2}{3}$'],
        correctIndex: 3,
        explanation: '$15k = 1 \\implies k = \\frac{1}{15}$. $E(X) = (-2 - 2 + 0 + 4 + 10)k = 10k = \\frac{2}{3}$.'
      },
      {
        id: '11-18',
        lessonId: 11,
        number: 18,
        prompt: 'Let $X$ have a Bernoulli distribution with mean $0.4$, then the variance of $(2X - 3)$ is',
        options: ['$0.24$', '$0.48$', '$0.6$', '$0.96$'],
        correctIndex: 3,
        explanation: '$\\operatorname{Var}(X) = 0.4 \\times 0.6 = 0.24$. $\\operatorname{Var}(2X - 3) = 2^2\\operatorname{Var}(X) = 4(0.24) = 0.96$.'
      },
      {
        id: '11-19',
        lessonId: 11,
        number: 19,
        prompt: 'If in $6$ trials, $X$ is a binomial variable which follows the relation $9P(X = 4) = P(X = 2)$, then the probability of success is',
        options: ['$0.125$', '$0.25$', '$0.375$', '$0.75$'],
        correctIndex: 1,
        explanation: '$9\\binom{6}{4}p^4q^2 = \\binom{6}{2}p^2q^4 \\implies 9p^2 = q^2 \\implies 3p = 1 - p \\implies p = 0.25$.'
      },
      {
        id: '11-20',
        lessonId: 11,
        number: 20,
        prompt: 'A computer salesperson knows from his past experience that he sells computers to one in every twenty customers who enter the showroom. What is the probability that he will sell a computer to exactly two of the next three customers?',
        options: ['$\\frac{57}{20^3}$', '$\\frac{57}{20^2}$', '$\\frac{19^3}{20^3}$', '$\\frac{57}{20}$'],
        correctIndex: 0,
        explanation: '$p = \\frac{1}{20}, q = \\frac{19}{20}, n = 3$. $P(X=2) = \\binom{3}{2}\\left(\\frac{1}{20}\\right)^2\\left(\\frac{19}{20}\\right) = \\frac{57}{20^3}$.'
      }
    ]
  },
  {
    id: 12,
    volume: 2,
    title: 'Discrete Mathematics',
    shortTitle: 'Discrete Mathematics',
    summary: 'Binary operations, algebraic properties, mathematical logic, truth tables, and duality.',
    questionCount: 20,
    questions: [
      {
        id: '12-1',
        lessonId: 12,
        number: 1,
        prompt: 'A binary operation on a set $S$ is a function from',
        options: ['$S \\to S$', '$(S \\times S) \\to S$', '$S \\to (S \\times S)$', '$(S \\times S) \\to (S \\times S)$'],
        correctIndex: 1,
        explanation: 'A binary operation combines two elements of $S$ to produce an element of $S$, so its domain is $S \\times S$ and codomain is $S$.'
      },
      {
        id: '12-2',
        lessonId: 12,
        number: 2,
        prompt: 'Subtraction is not a binary operation in',
        options: ['$\\mathbb{R}$', '$\\mathbb{Z}$', '$\\mathbb{N}$', '$\\mathbb{Q}$'],
        correctIndex: 2,
        explanation: 'For natural numbers $2, 5 \\in \\mathbb{N}$, $2 - 5 = -3 \\notin \\mathbb{N}$, so $\\mathbb{N}$ is not closed under subtraction.'
      },
      {
        id: '12-3',
        lessonId: 12,
        number: 3,
        prompt: 'Which one of the following is a binary operation on $\\mathbb{N}$?',
        options: ['Subtraction', 'Multiplication', 'Division', 'All the above'],
        correctIndex: 1,
        explanation: 'The product of any two natural numbers is always a natural number.'
      },
      {
        id: '12-4',
        lessonId: 12,
        number: 4,
        prompt: 'In the set $\\mathbb{R}$ of real numbers $*$ is defined as follows. Which one of the following is not a binary operation on $\\mathbb{R}$?',
        options: ['$a * b = \\min(a, b)$', '$a * b = \\max(a, b)$', '$a * b = a$', '$a * b = a^b$'],
        correctIndex: 3,
        explanation: 'For negative $a$ and fractional $b$ (e.g., $(-2)^{1/2}$), $a^b$ is not a real number.'
      },
      {
        id: '12-5',
        lessonId: 12,
        number: 5,
        prompt: 'The operation $*$ defined by $a * b = \\frac{ab}{7}$ is not a binary operation on',
        options: ['$\\mathbb{Q}^+$', '$\\mathbb{Z}$', '$\\mathbb{R}$', '$\\mathbb{C}$'],
        correctIndex: 1,
        explanation: 'For integers $1, 2 \\in \\mathbb{Z}$, $1 * 2 = \\frac{2}{7} \\notin \\mathbb{Z}$.'
      },
      {
        id: '12-6',
        lessonId: 12,
        number: 6,
        prompt: 'In the set $\\mathbb{Q}$ define $a \\odot b = a + b + ab$. For what value of $y$, $3 \\odot (y \\odot 5) = 7$?',
        options: ['$y = \\frac{2}{3}$', '$y = \\frac{-2}{3}$', '$y = \\frac{-3}{2}$', '$y = 4$'],
        correctIndex: 1,
        explanation: '$y \\odot 5 = 6y + 5$. Then $3 \\odot (6y+5) = 3 + (6y+5) + 3(6y+5) = 24y + 23 = 7 \\implies 24y = -16 \\implies y = \\frac{-2}{3}$.'
      },
      {
        id: '12-7',
        lessonId: 12,
        number: 7,
        prompt: 'If $a * b = \\sqrt{a^2 + b^2}$ on the real numbers then $*$ is',
        options: [
          'commutative but not associative',
          'associative but not commutative',
          'both commutative and associative',
          'neither commutative nor associative'
        ],
        correctIndex: 2,
        explanation: '$a * b = \\sqrt{a^2+b^2} = b * a$ and $(a*b)*c = \\sqrt{a^2+b^2+c^2} = a*(b*c)$.'
      },
      {
        id: '12-8',
        lessonId: 12,
        number: 8,
        prompt: 'Which one of the following statements has the truth value $T$?',
        options: [
          '$\\sin x$ is an even function.',
          'Every square matrix is non-singular',
          'The product of complex number and its conjugate is purely imaginary',
          '$\\sqrt{5}$ is an irrational number'
        ],
        correctIndex: 3,
        explanation: '$\\sqrt{5}$ is irrational is true ($T$); the other three statements are false.'
      },
      {
        id: '12-9',
        lessonId: 12,
        number: 9,
        prompt: 'Which one of the following statements has truth value $F$?',
        options: [
          'Chennai is in India or $\\sqrt{2}$ is an integer',
          'Chennai is in India or $\\sqrt{2}$ is an irrational number',
          'Chennai is in China or $\\sqrt{2}$ is an integer',
          'Chennai is in China or $\\sqrt{2}$ is an irrational number'
        ],
        correctIndex: 2,
        explanation: 'Both components of "Chennai is in China or $\\sqrt{2}$ is an integer" are false, so the disjunction is $F$.'
      },
      {
        id: '12-10',
        lessonId: 12,
        number: 10,
        prompt: 'If a compound statement involves $3$ simple statements, then the number of rows in the truth table is',
        options: ['$9$', '$8$', '$6$', '$3$'],
        correctIndex: 1,
        explanation: 'For $n = 3$ simple statements, the truth table has $2^3 = 8$ rows.'
      },
      {
        id: '12-11',
        lessonId: 12,
        number: 11,
        prompt: 'Which one is the inverse of the statement $(p \\lor q) \\to (p \\land q)$?',
        options: [
          '$(p \\land q) \\to (p \\lor q)$',
          '$\\neg(p \\lor q) \\to (p \\land q)$',
          '$(\\neg p \\lor \\neg q) \\to (\\neg p \\land \\neg q)$',
          '$(\\neg p \\land \\neg q) \\to (\\neg p \\lor \\neg q)$'
        ],
        correctIndex: 3,
        explanation: 'Inverse of $A \\to B$ is $\\neg A \\to \\neg B$, which by De Morgan’s laws is $(\\neg p \\land \\neg q) \\to (\\neg p \\lor \\neg q)$.'
      },
      {
        id: '12-12',
        lessonId: 12,
        number: 12,
        prompt: 'Which one is the contrapositive of the statement $(p \\lor q) \\to r$?',
        options: [
          '$\\neg r \\to (\\neg p \\land \\neg q)$',
          '$\\neg r \\to (p \\lor q)$',
          '$r \\to (p \\land q)$',
          '$p \\to (q \\lor r)$'
        ],
        correctIndex: 0,
        explanation: 'Contrapositive of $(p \\lor q) \\to r$ is $\\neg r \\to \\neg(p \\lor q) \\equiv \\neg r \\to (\\neg p \\land \\neg q)$.'
      },
      {
        id: '12-13',
        lessonId: 12,
        number: 13,
        prompt: 'The truth table for $(p \\land q) \\lor \\neg q$ is given below. Which one of the following is true for $(a), (b), (c), (d)$?',
        table: {
          headers: ['$p$', '$q$', '$(p \\land q) \\lor (\\neg q)$'],
          rows: [
            ['$T$', '$T$', '$(a)$'],
            ['$T$', '$F$', '$(b)$'],
            ['$F$', '$T$', '$(c)$'],
            ['$F$', '$F$', '$(d)$']
          ]
        },
        options: ['$T, T, T, T$', '$T, F, T, T$', '$T, T, F, T$', '$T, F, F, F$'],
        correctIndex: 2,
        explanation: 'Evaluating $(p \\land q) \\lor \\neg q$ row by row gives $T, T, F, T$.'
      },
      {
        id: '12-14',
        lessonId: 12,
        number: 14,
        prompt: 'In the last column of the truth table for $\\neg(p \\lor \\neg q)$ the number of final outcomes of the truth value $F$ are',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correctIndex: 2,
        explanation: '$\\neg(p \\lor \\neg q) \\equiv \\neg p \\land q$ is $T$ only for $(F, T)$ and $F$ in the other $3$ rows.'
      },
      {
        id: '12-15',
        lessonId: 12,
        number: 15,
        prompt: 'Which one of the following is incorrect? For any two propositions $p$ and $q$, we have',
        options: [
          '$\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$',
          '$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$',
          '$\\neg(p \\lor q) \\equiv \\neg p \\lor \\neg q$',
          '$\\neg(\\neg p) \\equiv p$'
        ],
        correctIndex: 2,
        explanation: 'By De Morgan’s law, $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$, not $\\neg p \\lor \\neg q$.'
      },
      {
        id: '12-16',
        lessonId: 12,
        number: 16,
        prompt: 'Which one of the following is correct for the truth values $(a), (b), (c), (d)$ of $(p \\land q) \\to \\neg p$?',
        table: {
          headers: ['$p$', '$q$', '$(p \\land q) \\to \\neg p$'],
          rows: [
            ['$T$', '$T$', '$(a)$'],
            ['$T$', '$F$', '$(b)$'],
            ['$F$', '$T$', '$(c)$'],
            ['$F$', '$F$', '$(d)$']
          ]
        },
        options: ['$T, T, T, T$', '$F, T, T, T$', '$F, F, T, T$', '$T, T, T, F$'],
        correctIndex: 1,
        explanation: 'Only row 1 gives $T \\to F \\equiv F$; the remaining three rows evaluate to $T$.'
      },
      {
        id: '12-17',
        lessonId: 12,
        number: 17,
        prompt: 'The dual of $\\neg(p \\lor q) \\lor [p \\lor (p \\land \\neg r)]$ is',
        options: [
          '$\\neg(p \\land q) \\land [p \\lor (p \\land \\neg r)]$',
          '$(p \\land q) \\land [p \\land (p \\lor \\neg r)]$',
          '$\\neg(p \\land q) \\land [p \\land (p \\land r)]$',
          '$\\neg(p \\land q) \\land [p \\land (p \\lor \\neg r)]$'
        ],
        correctIndex: 3,
        explanation: 'Interchanging $\\lor$ and $\\land$ throughout produces $\\neg(p \\land q) \\land [p \\land (p \\lor \\neg r)]$.'
      },
      {
        id: '12-18',
        lessonId: 12,
        number: 18,
        prompt: 'The proposition $p \\land (\\neg p \\lor q)$ is',
        options: [
          'a tautology',
          'a contradiction',
          'logically equivalent to $p \\land q$',
          'logically equivalent to $p \\lor q$'
        ],
        correctIndex: 2,
        explanation: '$p \\land (\\neg p \\lor q) \\equiv (p \\land \\neg p) \\lor (p \\land q) \\equiv F \\lor (p \\land q) \\equiv p \\land q$.'
      },
      {
        id: '12-19',
        lessonId: 12,
        number: 19,
        prompt: 'Determine the truth value of each of the following statements: (a) $4+2=5$ and $6+3=9$, (b) $3+2=5$ and $6+1=7$, (c) $4+5=9$ and $1+2=4$, (d) $3+2=5$ and $4+7=11$',
        options: ['$F, T, F, T$', '$T, F, T, F$', '$T, T, F, F$', '$F, F, T, T$'],
        correctIndex: 0,
        explanation: 'Conjunctions (b) and (d) have both parts true ($T$), while (a) and (c) have one false part ($F$).'
      },
      {
        id: '12-20',
        lessonId: 12,
        number: 20,
        prompt: 'Which one of the following is not true?',
        options: [
          'Negation of a negation of a statement is the statement itself.',
          'If the last column of the truth table contains only $T$ then it is a tautology.',
          'If the last column of its truth table contains only $F$ then it is a contradiction.',
          'If $p$ and $q$ are any two statements then $p \\leftrightarrow q$ is a tautology.'
        ],
        correctIndex: 3,
        explanation: 'In general, $p \\leftrightarrow q$ is false whenever $p$ and $q$ have opposite truth values, so it is not a tautology.'
      }
    ]
  }
];
