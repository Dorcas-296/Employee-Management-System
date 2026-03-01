import mongoose from 'mongoose'

const activitiesSchema = new mongoose.Schema({
  activities_name: {type: String, required: true},
  description: {type: String},
  createAt: {type: Date, default: Date.now},
  updatedAt: {type: Date, default: Date.now}

})

const Activities = mongoose.model("Activities", activitiesSchema)

export default Activities;