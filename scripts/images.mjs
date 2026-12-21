import sharp from 'sharp'
for (const [name, width] of [['profile',640],['logo',180],['favicon',96]]) {
  await sharp('public/'+name+'.png').resize(width).webp({quality:86}).toFile('public/'+name+'.webp')
}
