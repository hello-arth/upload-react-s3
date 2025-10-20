const fs = require("fs")
const util = require("util")
const crypto = require("crypto")

const unlinkFile = util.promisify(fs.unlink)

const { uploadFile, getAllFiles, getFileStream } = require("../s3")

const fileController = {
  // POST /images
  uploadFile: async (req, res) => {
    const file = req.file;
    const fileHash = crypto.randomBytes(10).toString("hex")
    const fileName = `${fileHash}-${file.originalname}`

    const result = await uploadFile(file, fileName)
    await unlinkFile(file.path)
    res.send({ imagePath: `/images/${result.Key}` })
  },

  // GET /images
  getImages: async (req, res) => {
    const contents = await getAllFiles()
    return res.json(contents.map((content) => content.Key))
  },

  // GET /images/:key
  getImageByKey: async (req, res) => {
    const key = req.params.key
    const readStream = getFileStream(key)

    readStream.pipe(res)
  }
}

exports.fileController = fileController