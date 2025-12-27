import ErrorHandler from '../utilies/handleError.js';
import Profile from '../models/detailModels.js'
import APIFunctionality from '../utilies/apiFunctionality.js';
import handleAsyncerror from '../middleware/handleAsyncerror.js'

// http://localhost:8000/api/v1/profile/6922d3459c30d7301f79ccbf?keyword=Male

//create profile
export const createProfile = async (req, res) => {
  try {
    const data = req.body;

    // ⭐ Add image path only if file uploaded
    if (req.file) {
      data.image = req.file.path;
    }

    const profile = await Profile.create(data);

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




//get profile
export const getAllProfiles = handleAsyncerror(async (req, res, next) => {
  const resultPerPage = 3;

  // 1. Apply search & filter
  const apiFeatures = new APIFunctionality(Profile.find(), req.query)
    .search()
    .filter();

  // 2. Count filtered results
  const filteredQuery = apiFeatures.query.clone();
  const profileCount = await filteredQuery.countDocuments();

  // 3. Total pages
  const totalPage = Math.ceil(profileCount / resultPerPage);

  // 4. Current page
  const Page = Number(req.query.page) || 1;

  // 5. Invalid page check
  if (Page < 1 || Page > totalPage) {
    return next(new ErrorHandler("page not found", 404));
  }

  // 6. Apply pagination only AFTER counting
  apiFeatures.pagination(resultPerPage);

  // 7. Get paginated data
  const profiles = await apiFeatures.query;

  res.status(200).json({
    success: true,
    profiles,
    profileCount,
    totalPage,
    currentPage: Page
  });
});



//update product
export const updateProfile = async (req, res) => {
  try {
    // trim ID to remove any \n or spaces
    const id = req.params.id.trim();

    let profile = await Profile.findById(id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    if (req.file) {
  req.body.image = req.file.path;
}


    profile = await Profile.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      profile,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//delete profile
export const deleteProfile = async (req, res) => {
  try {
    // Trim ID (important to avoid \n errors)
    const id = req.params.id.trim();

    const profile = await Profile.findById(id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    await profile.deleteOne();

    res.status(200).json({
      success: true,
      message: "Profile deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getSingleProfile = async (req, res) => {
  try {
    // Trim ID to remove unwanted \n or spaces
    const id = req.params.id.trim();

    const profile = await Profile.findById(id);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    res.status(200).json({
      success: true,
      profile,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
