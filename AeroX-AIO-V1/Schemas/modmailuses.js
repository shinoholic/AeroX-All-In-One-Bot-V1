const { model, Schema } = require('mongoose');
 
let modmailuses = new Schema({
    User: String,
    Guild: String,
    Channel: String
});
 
module.exports = model('modmailuses', modmailuses);

/*
*/

/*
: ! Aegis !
    + Discord: shinoholic
    + Portfolio: https://shino.bond
    + Community: https://discord.gg/8wfT8SfB5Z  (AeroX Development )
    + for any queries reach out Community or DM me.
*/
