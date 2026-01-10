import User from "../models/user.model.js";

const allUser = async (_, res) => {
  const profils = await User.find();
  try {
    res.status(200).json({
      success: true,
      message: "All user profile fetched succesfully",
      data: profils,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      message: "Something went wrong",
    });
  }
};

const singleUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    res.status(200).json({
      success: true,
      message: "Single profile fetched successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      message: "Something went wrong",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      firstName,
      lastName,
      email,
      NIDNumber,
      phoneNumber,
      password,
      bloodGroup,
    } = req.body;
    const user = await User.findByIdAndUpdate(
      id,
      {
        firstName,
        lastName,
        email,
        NIDNumber,
        phoneNumber,
        password,
        bloodGroup,
      },
      { new: true }
    );
    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      message: "Something went wrong",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await User.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      message: "Something went wrong",
    });
  }
};

const profileController = {
  allUser,
  singleUser,
  updateUser,
  deleteUser,
};

export default profileController;
