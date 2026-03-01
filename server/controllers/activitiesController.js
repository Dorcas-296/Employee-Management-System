import Activities from "../models/Activities.js";

const getActivities = async (req, res) => {
  try {
    const activities = await Activities.find()
    return res.status(200).json({success: true, activities})
  } catch (error) {
    return res.status(500).json({success: false, error: "get activities server error"})
  }
}

const addActivities = async (req, res) => {
   try {
      const {activities_name, description} = req.body;
      const newActivities = new Activities({
        activities_name,
        description
      })
      await newActivities.save()
      return res.status(200).json({success: true, activities: newActivities})
   } catch(error) {
    return res.status(500).json({success: false, error: "add activities server error"})
   }
}

const getActivity = async (req, res) => {
  try {
    const {id} = req.params;
    const activities = await Activities.findById({_id: id})
     return res.status(200).json({success: true, activities})
  } catch (error) {
    return res.status(500).json({success: false, error: "get activity server error"})
  }
}

const updateActivities = async (req, res) => {
  try {
    const {id} = req.params;
    const {activities_name, description} = req.body;
    const updateActivities = await Activities.findByIdAndUpdate({_id: id}, {
      activities_name,
      description
    })
    return res.status(200).json({success: true, updateActivities})
  } catch (error) {
    return res.status(500).json({success: false, error: "update activities server error"})
  }
}

const deleteActivities = async (req,res) => {
   try {
    const {id} = req.params;
    const deleteActivities = await Activities.findByIdAndDelete({_id: id})
    return res.status(200).json({success: true, deleteActivities})
  } catch (error) {
    return res.status(500).json({success: false, error: "delete activities server error"})
  }
}

export {addActivities, getActivities, getActivity, updateActivities, deleteActivities}