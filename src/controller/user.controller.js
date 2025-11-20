import User from '../schema/user.schema.js';
import asyncHandler from '../utils/async-handler.js';
import { ApiError } from '../utils/custom-error.js';
import { successRes } from '../utils/success-response.js';

class UserController {
    // CREATE
    create = asyncHandler(async (req, res) => {
        const { email } = req.body;
        const existsUser = await User.findOne({ email });
        if (existsUser) {
            throw new ApiError(409, 'User with this email already exists');
        }
        const newUser = await User.create(req.body);
        return successRes(res, newUser, 201);
    });

    // GET ALL
    getAll = asyncHandler(async (_req, res) => {
        const users = await User.find();
        return successRes(res, users);
    });

    // GET BY ID
    getById = asyncHandler(async (req, res) => {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return successRes(res, user);
    });

    // UPDATE
    update = asyncHandler(async (req, res) => {
        const { id } = req.params;
        const user = await User.findByIdAndUpdate(id, req.body, { new: true });
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return successRes(res, user);
    });

    // DELETE
    delete = asyncHandler(async (req, res) => {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            throw new ApiError(404, 'User not found');
        }
        return successRes(res, user, 200);
    });
}

export default new UserController();
