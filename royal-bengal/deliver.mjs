// Run from this project directory with the dependencies listed in README.md.
import {draw,plates} from './draw.mjs'
import {images,run,raster} from './render.mjs'

draw()
plates()
images()
raster('build/scene.svg','build/scene.png',7680)
run('inkscape',['build/heading.svg','--export-dpi=320','-o','build/heading.pdf'])
run('python3',['print.py'])
run('python3',['pack.py'])
run('python3',['verify.py'])
