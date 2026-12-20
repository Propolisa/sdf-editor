// The Pool's script and the original's textures, loaded when the template opens (src/stores/scenes.js), as the scene's
// own source and data-URL assets, so a saved Pool carries them
import source from './pool.script.js?raw'
import tiles from '../../../../water/assets/tiles.jpg?inline'
import xpos from '../../../../water/assets/xpos.jpg?inline'
import xneg from '../../../../water/assets/xneg.jpg?inline'
import ypos from '../../../../water/assets/ypos.jpg?inline'
import zpos from '../../../../water/assets/zpos.jpg?inline'
import zneg from '../../../../water/assets/zneg.jpg?inline'

export const scripts = [{ name: 'Pool', source, assets: { 'tiles.jpg': tiles, 'xpos.jpg': xpos, 'xneg.jpg': xneg, 'ypos.jpg': ypos, 'zpos.jpg': zpos, 'zneg.jpg': zneg } }]
