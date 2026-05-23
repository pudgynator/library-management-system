
export const getLogout = (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid');
        return res.redirect('/api/auth');
    });
};