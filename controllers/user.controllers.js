const getCurrentUser = async(req, res) => {
    res.status(200).json({ message: 'User profile', user: req.user })
}

export { getCurrentUser };