const express = require('express');
const ShowModel = require('../models/show.model.js');

const showRouter = express.Router();

showRouter.post('/add-show', async(req, res) => {
    try {
       const addShow = new ShowModel(req.body);
       await addShow.save();
       res.status(200).send({
        success: true,
        message: 'New show added successfully',
        data: addShow
       })   
    } catch (error) {
        res.status(400).send({
            success: false,
            message: "Could not add the show",
        })
    }
});

showRouter.post('/get-all-show', async(req, res) => {
    try {
       const addShow = await ShowModel.find({theatre:req.body.theatreId}).populate('movie').populate('theatre');
       res.status(200).send({
        success: true,
        message: 'Successfully get all shows',
        data: addShow
       })   
    } catch (error) {
        res.status(400).send({
            success: false,
            message: "Could not get the show",
        })
    }
});

showRouter.put('/update-show', async (req, res) => {
    try {
        const updatedShow = await ShowModel.findByIdAndUpdate(req.body.id, req.body);
        res.status(200).send({
            success:true,
            message: 'The show updated successfully',
            data: updatedShow
        })
    } catch (error) {
        res.status(500).send({
            success:false,
            message: 'The show could not be updated',
            error: error
        })
    }
});
showRouter.delete('/delete-show', async (req, res) => {
    try {
        const deletedShow = await ShowModel.findByIdAndUpdate(req.body.id, req.body);
        res.status(200).send({
            success: true,
            message: 'The show deleted successfully',
            data: deletedShow
        })
    } catch (error) {
        res.status(500).send({
            success: false,
            message: 'The show could not deleted',
            error: error
        })
    }
});


module.exports = showRouter;