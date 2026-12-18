import ImageKit, { toFile } from '@imagekit/nodejs';
import config from '../config/env.js';

const client = new ImageKit({
    privateKey: config.IMAGEKIT_PRIVATE_KEY, // This is the default and can be omitted
});


// const response = await client.files.upload({
//   file: fs.createReadStream('path/to/file'),
//   fileName: 'file-name.jpg',
// });


export const uploadFile = async ({ buffer, fileName }) => {

    const response = await client.files.upload({
        file: await toFile(buffer),
        fileName: fileName,
        folder: "snitch"
    })
    console.log(response);

    return response
}
