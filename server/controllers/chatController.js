const Message = require("../models/Message");

exports.getMessages = async (
  req,
  res
) => {
  try {

    const messages =
      await Message.find({
        chatId: req.params.chatId,
      })
        .populate(
          "sender",
          "name email"
        )
        .sort({
          createdAt: 1,
        });

    res.status(200).json({
      success: true,
      messages,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        "Unable to load messages",
    });
  }
};

exports.sendMessage = async (
  req,
  res
) => {
  try {

    const {
      chatId,
      text,
    } = req.body;

    const message =
      await Message.create({
        chatId,
        sender: req.user._id,
        text,
      });

    res.status(201).json({
      success: true,
      message,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        "Unable to send message",
    });
  }
};