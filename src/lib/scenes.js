import { library } from './scenes/library.js'
import { gallery } from './scenes/gallery.js'
import { spinner } from './scenes/spinner.js'
import { pool, poolScripts } from './scenes/pool.js'
export const FISH = {
  op: 'opUnion',
  args: {},
  material: {},
  modifiers: [
    {
      op: 'opTransform',
      args: {
        transform: [
          0.8985491991043091, 0, 0, 0, 0, 0.8985491991043091, 0, 0, 0, 0, 0.8985491991043091, 0,
          1.0199847221374512, -0.07267738878726959, -4.361393451690674, 1,
        ],
      },
    },
  ],
  children: [
    {
      op: 'opSmoothUnion',
      args: {
        k: 0.5999999999999996,
      },
      material: {},
      modifiers: [],
      children: [
        {
          op: 'opUnion',
          args: {},
          material: {},
          modifiers: [],
          children: [
            {
              op: 'sdSphere',
              args: {
                r: 1,
              },
              material: {
                r: 0.10980392156862745,
                g: 0.10980392156862745,
                b: 0.10980392156862745,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [0.9560816287994385, 0.20833133161067963, -7.925379753112793],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 0.5,
                  },
                },
              ],
              children: [],
              name: 'Pupil',
            },
            {
              op: 'sdSphere',
              args: {
                r: 1,
              },
              material: {
                r: 1,
                g: 0.4117647058823529,
                b: 0.4117647058823529,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [0.5365554094314575, -0.26004958152770996, -7.649009704589844],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 0.9686086773872375,
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdSphere',
              args: {
                r: 1,
              },
              material: {
                r: 1,
                g: 1,
                b: 1,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [0.8018412590026855, -0.09077188372612, -7.735627174377441],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 0.859916627407074,
                  },
                },
              ],
              children: [],
            },
          ],
          name: 'Eye Left',
        },
        {
          op: 'opUnion',
          args: {},
          material: {},
          modifiers: [],
          children: [
            {
              op: 'sdSphere',
              args: {
                r: 1,
              },
              material: {
                r: 0.10980392156862745,
                g: 0.10980392156862745,
                b: 0.10980392156862745,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [-0.7556820511817932, 0.13276013731956482, -7.878068923950195],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 0.5,
                  },
                },
              ],
              children: [],
              name: 'Pupil',
            },
            {
              op: 'sdSphere',
              args: {
                r: 1,
              },
              material: {
                r: 1,
                g: 0.49019607843137253,
                b: 0.49019607843137253,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [-0.4350871741771698, -0.4401305019855499, -7.4891886711120605],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 1,
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdSphere',
              args: {
                r: 1,
              },
              material: {
                r: 1,
                g: 1,
                b: 1,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [-0.5937213897705078, -0.19072747230529785, -7.703766822814941],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 0.859916627407074,
                  },
                },
              ],
              children: [],
            },
          ],
          name: 'Eye right',
        },
        {
          op: 'opSmoothSubtract',
          args: {
            k: 1.1500000000000004,
          },
          material: {},
          modifiers: [
            {
              op: 'opTransform',
              args: {
                transform: [
                  1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -0.4250311255455017, 0.08961498737335205,
                  -0.07714631408452988, 1,
                ],
              },
            },
          ],
          children: [
            {
              op: 'sdBox',
              args: {
                b: [0.25, 1.5, 1],
              },
              material: {
                r: 1,
                g: 0,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [0.23359587788581848, -0.386101633310318, -0.2055586725473404],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 0.9653487205505371,
                  },
                },
              ],
              children: [],
              name: 'Base',
            },
            {
              op: 'sdBox',
              args: {
                b: [1, 1.25, 1],
              },
              material: {
                r: 1,
                g: 0.8588235294117647,
                b: 0.8588235294117647,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [0.04964558407664299, 1.7400918006896973, -0.7176820039749146],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: -0.0888465614047396,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: -0.3231497095298338,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0.012580207365254718,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 1,
                  },
                },
              ],
              children: [],
              name: 'Cut',
            },
            {
              op: 'sdBox',
              args: {
                b: [1, 1.25, 1],
              },
              material: {
                r: 0.9098039215686274,
                g: 0.6078431372549019,
                b: 0.6078431372549019,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [1.7282251119613647, -1.5514984130859375, -2.669052839279175],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: -1.144996589393863,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: -1.2993689694334671,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0.8856351053665045,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 1,
                  },
                },
              ],
              children: [],
              name: 'Cut',
            },
            {
              op: 'sdBox',
              args: {
                b: [1, 1.25, 1],
              },
              material: {
                r: 1,
                g: 0.8117647058823529,
                b: 0.8117647058823529,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [-0.019461479038000107, -0.5563861131668091, 1.4647926092147827],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: -3.119380840121163,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: -0.7102979245885467,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: -1.9469499591650175,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 1,
                  },
                },
              ],
              children: [],
              name: 'Cut',
            },
          ],
          name: 'Tail',
        },
        {
          op: 'opSmoothUnion',
          args: {
            k: 2.0999999999999996,
          },
          material: {},
          modifiers: [
            {
              op: 'opTransform',
              args: {
                transform: [
                  1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0.06419917941093445, 0.1797861009836197,
                  -0.14295856654644012, 1,
                ],
              },
            },
          ],
          children: [
            {
              op: 'sdEllipsoid',
              args: {
                r: [-0.5, 1.5, 4.25],
              },
              material: {
                r: 1,
                g: 1,
                b: 1,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [0.41073817014694214, -0.6827787160873413, -4.809685707092285],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0.07055763311986529,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0.0002741541929570287,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0.004732607904532959,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 0.9462183117866516,
                  },
                },
              ],
              children: [],
              name: 'Base',
            },
            {
              op: 'sdEllipsoid',
              args: {
                r: [0.75, 1.5, -2.5],
              },
              material: {
                r: 1,
                g: 0,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [0.1525159627199173, -1.7613356113433838, -5.498320579528809],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 1,
                  },
                },
              ],
              children: [],
              name: 'Belly',
            },
          ],
          name: 'Body',
        },
        {
          op: 'opUnion',
          args: {},
          material: {},
          modifiers: [],
          children: [
            {
              op: 'sdBox',
              args: {
                b: [0.01, 0.25, 0.75],
              },
              material: {
                r: 1,
                g: 1,
                b: 1,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [1.1380730271339417, -1.092974305152893, -5.262985706329346],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: -2.1620469611464332,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0.010938860068990086,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0.0009249300454875953,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 1,
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdBox',
              args: {
                b: [0.01, 0.25, 0.75],
              },
              material: {
                r: 1,
                g: 1,
                b: 1,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [-1, -1.5, -5],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: -1,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 1,
                  },
                },
              ],
              children: [],
            },
          ],
          name: 'Fins',
        },
        {
          op: 'opUnion',
          args: {},
          material: {},
          modifiers: [],
          children: [
            {
              op: 'sdTorus',
              args: {
                R: 0.3,
                r: 0.00001,
              },
              material: {
                r: 1,
                g: 0.8509803921568627,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [0, -0.5, -8.75],
                  },
                },
                {
                  op: 'opRotateY',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opRotateX',
                  args: {
                    a: -1.5,
                  },
                },
                {
                  op: 'opRotateZ',
                  args: {
                    a: 0,
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 1,
                  },
                },
              ],
              children: [],
            },
          ],
        },
      ],
    },
  ],
  name: 'Fish',
}
// the sun where Blobby and Tree once drew it as a far sphere, low over a clear sky
const CLEAR_DAY_LOW_SUN = {
  sky: { kind: 'sky', zenith: { r: 0.18, g: 0.42, b: 0.85 }, horizon: { r: 0.7, g: 0.82, b: 0.95 }, ground: { r: 0.343, g: 0.365, b: 0.388 } },
  sun: { elevation: 11.2, azimuth: 171.3, colour: { r: 1, g: 0.9, b: 0.75 }, strength: 1.2, size: 2, visible: true },
  ambient: 0.35,
}

export const BLOBBY = {
  op: 'opUnion',
  args: {},
  material: {},
  modifiers: [],
  world: CLEAR_DAY_LOW_SUN,
  children: [
    {
      op: 'opSmoothUnion',
      args: {
        k: 0.07,
      },
      material: {},
      modifiers: [],
      children: [
        {
          op: 'opSmoothUnion',
          args: {
            k: 4.3,
          },
          material: {},
          modifiers: [],
          children: [
            {
              op: 'sdRoundBox',
              args: {
                b: [3, 0.2, 3],
                r: 0.5,
              },
              material: {
                r: 0,
                g: 1,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTransform',
                  args: {
                    transform: [
                      0.9569809436798096, 0, 0, 0, 0, 0.9569809436798096, 0, 0, 0, 0,
                      0.9569809436798096, 0, 1.4635099172592163, 0.979081392288208,
                      -0.564034104347229, 1,
                    ],
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdSphere',
              args: {
                r: 0.3,
              },
              material: {
                r: 1,
                g: 0,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [-1.1038107872009277, -1.0669211149215698, -1.396336317062378],
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 1,
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdSphere',
              args: {
                r: 0.3,
              },
              material: {
                r: 1,
                g: 0,
                b: 1,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTranslate',
                  args: {
                    t: [-2, 0.1, 1.5],
                  },
                },
                {
                  op: 'opScale',
                  args: {
                    s: 0.9172006845474243,
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdSphere',
              args: {
                r: 0.25,
              },
              material: {
                r: 1,
                g: 0,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTransform',
                  args: {
                    transform: [
                      1.147271752357483, 0, 0, 0, 0, 1.147271752357483, 0, 0, 0, 0,
                      1.147271752357483, 0, -1.1405925750732422, -2.2704484462738037,
                      -0.3205694556236267, 1,
                    ],
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdSphere',
              args: {
                r: 0.25,
              },
              material: {
                r: 1,
                g: 0,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTransform',
                  args: {
                    transform: [
                      1.147271752357483, 0, 0, 0, 0, 1.147271752357483, 0, 0, 0, 0,
                      1.147271752357483, 0, -5.060942649841309, -3.8529653549194336,
                      0.20217733085155487, 1,
                    ],
                  },
                },
              ],
              children: [],
              name: 'Fish',
            },
          ],
        },
        {
          op: 'opSmoothUnion',
          args: {
            k: 0.4,
          },
          material: {},
          modifiers: [],
          children: [
            {
              op: 'sdSphere',
              args: {
                r: 0.4,
              },
              material: {
                r: 0,
                g: 1,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTransform',
                  args: {
                    transform: [
                      0.7091838717460632, 0, 0, 0, 0, 0.7091838717460632, 0, 0, 0, 0,
                      0.7091838717460632, 0, -0.4909363389015198, -1.3352159261703491,
                      -0.14064471423625946, 1,
                    ],
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdSphere',
              args: {
                r: 0.35,
              },
              material: {
                r: 0,
                g: 1,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTransform',
                  args: {
                    transform: [
                      0.9741570949554443, 0, 0, 0, 0, 0.9741570949554443, 0, 0, 0, 0,
                      0.9741570949554443, 0, 0.14640864729881287, -1.3806310892105103,
                      -0.3531980812549591, 1,
                    ],
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdSphere',
              args: {
                r: 0.25,
              },
              material: {
                r: 0,
                g: 1,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTransform',
                  args: {
                    transform: [
                      0.3373071849346161, 0, 0, 0, 0, 0.3373071849346161, 0, 0, 0, 0,
                      0.3373071849346161, 0, 0.4102124273777008, -0.4862555265426636,
                      -0.3115430772304535, 1,
                    ],
                  },
                },
              ],
              children: [],
            },
            {
              op: 'sdSphere',
              args: {
                r: 0.3,
              },
              material: {
                r: 0,
                g: 1,
                b: 0,
                a: 1,
              },
              modifiers: [
                {
                  op: 'opTransform',
                  args: {
                    transform: [
                      0.7316351532936096, 0, 0, 0, 0, 0.7316351532936096, 0, 0, 0, 0,
                      0.7316351532936096, 0, 0.4897695779800415, -0.8959463834762573,
                      -0.39043208956718445, 1,
                    ],
                  },
                },
              ],
              children: [],
            },
          ],
        },
      ],
    },
  ],
}
export const Tree = {
  op: 'opUnion',
  world: CLEAR_DAY_LOW_SUN,
  children: [
    {
      op: 'opSmoothUnion',
      args: { k: 0.07 },
      children: [
        // Trunk: smooth opUnion of two overlapping spheres.
        {
          op: 'opSmoothUnion',
          args: { k: 0.3 },
          children: [
            {
              op: 'sdRoundBox',
              args: { b: [3, 0.2, 3], r: 0.5 },
              // Material: red
              material: { r: 0.0, g: 1.0, b: 0.0, a: 1.0 },

              modifiers: [
                { op: 'opTranslate', args: { t: [0.0, -0.5, 0.0] } },
                { op: 'opRotateY', args: { a: 0 } },
                { op: 'opRotateX', args: { a: 0 } },
                { op: 'opRotateZ', args: { a: 0 } },

                { op: 'opScale', args: { s: 1 } },
              ],
            },
            {
              op: 'sdSphere',
              args: { r: 0.3 },
              // Material: red
              material: { r: 1.0, g: 0.0, b: 0.0, a: 1.0 },
              // (Optionally, you could provide an "id" manually; otherwise it is auto-assigned.)
              modifiers: [
                { op: 'opTranslate', args: { t: [0.0, 0.3, 0.0] } },
                { op: 'opScale', args: { s: 1 } },
              ],
            },
            {
              op: 'sdSphere',
              args: { r: 0.3 },
              // Material: red
              material: { r: 1.0, g: 0.0, b: 1.0, a: 1.0 },
              // (Optionally, you could provide an "id" manually; otherwise it is auto-assigned.)
              modifiers: [
                { op: 'opTranslate', args: { t: [-2.0, 0.1, 1.5] } },
                { op: 'opScale', args: { s: 1 } },
              ],
            },
            {
              op: 'sdSphere',
              args: { r: 0.25 },
              material: { r: 1.0, g: 0.0, b: 0.0, a: 1.0 },
              modifiers: [{ op: 'opTranslate', args: { t: [0.0, 0.7, 0.0] } }],
            },
          ],
        },
        // Canopy: smooth opUnion of several spheres.
        {
          op: 'opSmoothUnion',
          args: { k: 0.4 },
          children: [
            {
              op: 'sdSphere',
              args: { r: 0.4 },
              // Material: green
              material: { r: 0.0, g: 1.0, b: 0.0, a: 1.0 },
              modifiers: [{ op: 'opTranslate', args: { t: [0.0, 1.2, 0.0] } }],
            },
            {
              op: 'sdSphere',
              args: { r: 0.35 },
              material: { r: 0.0, g: 1.0, b: 0.0, a: 1.0 },
              modifiers: [{ op: 'opTranslate', args: { t: [0.4, 1.3, 0.0] } }],
            },
            {
              op: 'sdSphere',
              args: { r: 0.25 },
              material: { r: 0.0, g: 1.0, b: 0.0, a: 1.0 },
              modifiers: [{ op: 'opTranslate', args: { t: [-0.4, 1.3, 0.0] } }],
            },
            {
              op: 'sdSphere',
              args: { r: 0.3 },
              material: { r: 0.0, g: 1.0, b: 0.0, a: 1.0 },
              modifiers: [{ op: 'opTranslate', args: { t: [0.0, 1.5, 0.4] } }],
            },
          ],
        },
      ],
    },
  ],
}


export const Tricolor = {
  "op": "opUnion",
  "args": {},
  "material": {},
  "modifiers": [],
  "children": [
    {
      "op": "opSmoothUnion",
      "args": {
        "k": 0.1
      },
      "material": {},
      "modifiers": [],
      "children": [
        {
          "op": "sdSphere",
          "args": {
            "r": 1
          },
          "material": {
            "r": 0,
            "g": 0.4,
            "b": 1,
            "a": 1
          },
          "modifiers": [
            {
              "op": "opTranslate",
              "args": {
                "t": [
                  -0.009655848145484924,
                  0.402660608291626,
                  -0.3629390001296997
                ]
              }
            },
            {
              "op": "opRotateY",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateX",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateZ",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opScale",
              "args": {
                "s": 1
              }
            }
          ],
          "children": []
        },
        {
          "op": "sdSphere",
          "args": {
            "r": 1
          },
          "material": {
            "r": 0.4666666666666667,
            "g": 1,
            "b": 0,
            "a": 1
          },
          "modifiers": [
            {
              "op": "opTranslate",
              "args": {
                "t": [
                  -0.20794589817523956,
                  0.12746268510818481,
                  -0.4542926251888275
                ]
              }
            },
            {
              "op": "opRotateY",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateX",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateZ",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opScale",
              "args": {
                "s": 1
              }
            }
          ],
          "children": []
        },
        {
          "op": "sdSphere",
          "args": {
            "r": 1
          },
          "material": {
            "r": 5,
            "g": 1,
            "b": 0,
            "a": 1
          },
          "modifiers": [
            {
              "op": "opTranslate",
              "args": {
                "t": [
                  0.3639211654663086,
                  -0.28134238719940186,
                  0.2776728868484497
                ]
              }
            },
            {
              "op": "opRotateY",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateX",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateZ",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opScale",
              "args": {
                "s": 1
              }
            }
          ],
          "children": []
        }
      ]
    }
  ]
}


// helper: build a thin capsule between two points
function capsule(a, b, r= 0.01) {
  return {
    op: 'sdCapsule',
    args: { a, b, r },
    material: { r: 1, g: 1, b: 1, a: 1 },
    modifiers: [],
    children: []
  };
}

// raw plus-sign strokes (centered at origin, vertical always Y, horizontal along +X)
function plusSignStrokes(horizAxis = [1,0,0], r) {
  return [
    // vertical stroke along Y
    capsule([0, -0.2, 0], [0, 0.2, 0], r),
    // horizontal stroke along horizAxis
    capsule(
      [-0.2 * horizAxis[0], -0.2 * horizAxis[1], -0.2 * horizAxis[2]],
      [ 0.2 * horizAxis[0],  0.2 * horizAxis[1],  0.2 * horizAxis[2]], r
    )
  ];
}

// wrap those into a little group, offset up +Y and out along horizAxis
function plusGroup(horizAxis = [1,0,0], outOffset = 0.5, r) {
  return {
    op: 'opUnion',
    args: {},
    material: {},
    modifiers: [
      // move up 0.3 in Y, and out along horizAxis by outOffset
      { op: 'opTranslate', args: { 
          t: [
            horizAxis[0] * outOffset,
            0,
            horizAxis[2] * outOffset
          ]
      }}
    ],
    children: plusSignStrokes(horizAxis, r)
  };
}

// letter generators in the X–Y plane (all X=0 for letterX, etc)

function letterX(r) {
  return [
    // diagonal from bottom‐left to top‐right
    capsule([-0.2, -0.2, 0], [0.2,  0.2, 0], r),
    // diagonal from top‐left to bottom‐right
    capsule([-0.2,  0.2, 0], [0.2, -0.2, 0], r)
  ];
}

function letterY(r) {
  return [
    capsule([-0.2, 0.2, 0], [0,    0,    0], r),
    capsule([ 0.2, 0.2, 0], [0,    0,    0], r),
    capsule([ 0,    0,    0], [0, -0.2,    0], r)
  ];
}
function letterZ(r) {
  return [
    capsule([-0.2,  0.2, 0], [0.2,  0.2, 0], r), 
    capsule([-0.2,  0.2, 0], [0.2, -0.2, 0], r),
    capsule([-0.2, -0.2, 0], [0.2, -0.2, 0], r)
  ];
}

function makeLabel(letterStrokes, translation, horizAxis=[1,0,0], outOffset=0.5, r) {
  return {
    op: 'opUnion',
    args: {},
    material: {},
    modifiers: [
      { op: 'opTranslate', args: { t: translation } }
    ],
    children: [
      plusGroup(horizAxis, outOffset, r),
      ...letterStrokes
    ]
  };
}

let axis3d_thickness = 0.01
// final scene
export const Axis3D = {
  op: 'opUnion',
  args: {}, material: {}, modifiers: [],
  children: [
    // X axis
    { op: 'sdCapsule',    args:{ a:[0,0,0], b:[5.5,0,0], r: axis3d_thickness }, material:{r:1,g:0,b:0,a:1}, modifiers:[] },
    { op: 'sdCappedCone', args:{ a:[5.5,0,0], b:[6,0,0], ra: axis3d_thickness*10, rb:0 }, material:{r:1,g:0,b:0,a:1}, modifiers:[] },

    // Y axis
    { op: 'sdCapsule',    args:{ a:[0,0,0], b:[0,5.5,0], r: axis3d_thickness }, material:{r:0,g:1,b:0,a:1}, modifiers:[] },
    { op: 'sdCappedCone', args:{ a:[0,5.5,0], b:[0,6,0], ra: axis3d_thickness*10, rb:0 }, material:{r:0,g:1,b:0,a:1}, modifiers:[] },

    // Z axis
    { op: 'sdCapsule',    args:{ a:[0,0,0], b:[0,0,5.5], r:axis3d_thickness }, material:{r:0,g:0,b:1,a:1}, modifiers:[] },
    { op: 'sdCappedCone', args:{ a:[0,0,5.5], b:[0,0,6], ra:axis3d_thickness*10, rb:0 }, material:{r:0,g:0,b:1,a:1}, modifiers:[] },
    
    // labels
    // X+ → horizAxis = Z  (push + out along +Z)
    makeLabel(letterX(axis3d_thickness), [6.8, 0,   0],undefined,undefined,axis3d_thickness),

    // Y+ → horizAxis = X  (default)
    makeLabel(letterY(axis3d_thickness), [0,   6.8, 0],undefined,undefined,axis3d_thickness),

    // Z+ → horizAxis = X  (default)
    makeLabel(letterZ(axis3d_thickness), [0,   0,   6.8],undefined,undefined,axis3d_thickness)
  ]
};
const FishBase2 = {
  "op": "opUnion",
  "args": {},
  "material": {},
  "modifiers": [],
  "children": [
    {
      "op": "opSubtract",
      "args": {},
      "material": {},
      "modifiers": [],
      "children": [
        {
          "op": "opSmoothUnion",
          "args": {
            "k": 1
          },
          "material": {},
          "modifiers": [],
          "children": [
            {
              "op": "sdEllipsoid",
              "args": {
                "r": [
                  0.5,
                  1,
                  1.75
                ]
              },
              "material": {
                "r": 0,
                "g": 0.4823529411764706,
                "b": 1,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      -0.0027908431366086006,
                      -0.0683119148015976,
                      -0.00003295873466413468
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": []
            },
            {
              "op": "sdEllipsoid",
              "args": {
                "r": [
                  0.25,
                  0.5,
                  1
                ]
              },
              "material": {
                "r": 0,
                "g": 0.4823529411764706,
                "b": 1,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      0.013106072321534157,
                      -0.07577518373727798,
                      2.08524751663208
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": []
            },
            {
              "op": "sdSphere",
              "args": {
                "r": 0.45
              },
              "material": {
                "r": 0,
                "g": 1,
                "b": 0.984313725490196,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      -0.05892213061451912,
                      -0.6236858367919922,
                      -0.2691953182220459
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": [],
              "name": "Belly Front"
            },
            {
              "op": "sdSphere",
              "args": {
                "r": 0.2
              },
              "material": {
                "r": 0,
                "g": 1,
                "b": 0.984313725490196,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      -0.02621185965836048,
                      -0.6477148532867432,
                      0.6294463276863098
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": [],
              "name": "Belly Back"
            },
            {
              "op": "sdSphere",
              "args": {
                "r": 0
              },
              "material": {
                "r": 0,
                "g": 1,
                "b": 0.984313725490196,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      -0.01693115569651127,
                      0.2899412214756012,
                      -2.2830495834350586
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": [],
              "name": "Beak"
            }
          ]
        },
        {
          "op": "sdSphere",
          "args": {
            "r": 1
          },
          "material": {
            "r": 0,
            "g": 1,
            "b": 0.984313725490196,
            "a": 1
          },
          "modifiers": [
            {
              "op": "opTranslate",
              "args": {
                "t": [
                  0.000011705596079991665,
                  0.34142300486564636,
                  -2.9632108211517334
                ]
              }
            },
            {
              "op": "opRotateY",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateX",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateZ",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opScale",
              "args": {
                "s": 1
              }
            }
          ],
          "children": []
        }
      ]
    }
  ]
}

const FishBase3 = {
  "op": "opUnion",
  "args": {},
  "material": {},
  "modifiers": [],
  "children": [
    {
      "op": "opSubtract",
      "args": {},
      "material": {},
      "modifiers": [
        {
          "op": "opSymmetryX",
          "args": {}
        }
      ],
      "children": [
        {
          "op": "opSmoothUnion",
          "args": {
            "k": 1
          },
          "material": {},
          "modifiers": [
            {
              "op": "opTransform",
              "args": {
                "transform": [
                  1,
                  0,
                  0,
                  0,
                  0,
                  1,
                  0,
                  0,
                  0,
                  0,
                  1,
                  0,
                  0.3566072881221771,
                  -0.1025998666882515,
                  -0.013160989619791508,
                  1
                ]
              }
            }
          ],
          "children": [
            {
              "op": "sdEllipsoid",
              "args": {
                "r": [
                  0.5,
                  1,
                  1.75
                ]
              },
              "material": {
                "r": 0,
                "g": 0.4823529411764706,
                "b": 1,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      0.1988784819841385,
                      0.21867316961288452,
                      -0.07053489983081818
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": []
            },
            {
              "op": "sdEllipsoid",
              "args": {
                "r": [
                  0.25,
                  0.5,
                  1
                ]
              },
              "material": {
                "r": 0,
                "g": 0.4823529411764706,
                "b": 1,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      0.011947354301810265,
                      -0.03429822251200676,
                      2.227487325668335
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": []
            },
            {
              "op": "sdSphere",
              "args": {
                "r": 0.47
              },
              "material": {
                "r": 0,
                "g": 1,
                "b": 0.984313725490196,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      0.19775159657001495,
                      -0.8539676666259766,
                      -0.1778528243303299
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": [],
              "name": "Belly Front"
            },
            {
              "op": "sdSphere",
              "args": {
                "r": 0.3
              },
              "material": {
                "r": 0,
                "g": 1,
                "b": 0.984313725490196,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      0.08792845159769058,
                      -0.41362181305885315,
                      0.448496013879776
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": [],
              "name": "Belly Back"
            },
            {
              "op": "sdSphere",
              "args": {
                "r": 0
              },
              "material": {
                "r": 0,
                "g": 1,
                "b": 0.984313725490196,
                "a": 1
              },
              "modifiers": [
                {
                  "op": "opTranslate",
                  "args": {
                    "t": [
                      -0.01693115569651127,
                      0.2899412214756012,
                      -2.2830495834350586
                    ]
                  }
                },
                {
                  "op": "opRotateY",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateX",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opRotateZ",
                  "args": {
                    "a": 0
                  }
                },
                {
                  "op": "opScale",
                  "args": {
                    "s": 1
                  }
                }
              ],
              "children": [],
              "name": "Beak"
            }
          ]
        },
        {
          "op": "sdSphere",
          "args": {
            "r": 1
          },
          "material": {
            "r": 0,
            "g": 1,
            "b": 0.984313725490196,
            "a": 1
          },
          "modifiers": [
            {
              "op": "opTranslate",
              "args": {
                "t": [
                  -0.08437824249267578,
                  0.03830096498131752,
                  -1.6957718133926392
                ]
              }
            },
            {
              "op": "opRotateY",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateX",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opRotateZ",
              "args": {
                "a": 0
              }
            },
            {
              "op": "opScale",
              "args": {
                "s": 1
              }
            }
          ],
          "children": []
        }
      ]
    }
  ]
}

const DEFAULT = FishBase3
export const SCENES = {FISH, Axis3D, BLOBBY, Tree, Tricolor, DEFAULT, FishBase2, LIBRARY: library(), PBR_GALLERY: gallery(), SPINNER: spinner(), POOL: pool()}
// templates whose scripts load when they open, kept out of the tree so it loads anywhere
export const SCENE_SCRIPTS = { POOL: poolScripts }