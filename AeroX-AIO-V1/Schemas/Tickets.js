const { Schema, model } = require("mongoose");
const createSchema = new Schema({
  GuildID: String,
  ChannelID: String,
  TicketID: String,
  CreatorID: String,
  CreatorTag: String,
  MembersID: [String],
  CreatedAt: String,
  Deleted: Boolean,
  Closed: Boolean,
  Archived: Boolean,
  MessageID: String, // Required for deletion of messages!
});

module.exports = model("Tickets", createSchema, "Tickets");

/*
*/

/*
: ! Aegis !
    + Discord: shinoholic
    + Portfolio: https://shino.bond
    + Community: https://discord.gg/8wfT8SfB5Z  (AeroX Development )
    + for any queries reach out Community or DM me.
*/
