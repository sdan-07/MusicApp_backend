const { ImageKit } = require('@imagekit/nodejs')

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
})

const uploadFile = async (buffer) => {
    try{
        const result = await client.files.upload({
            file: buffer.toString("base64"),
            fileName: `audio-${Date.now()}`,
            folder: 'backend-music-app/music'
        });
        return result
    }catch(err){
        console.error("Audio file upload error", err)
        return null
    }
}

module.exports = {uploadFile}