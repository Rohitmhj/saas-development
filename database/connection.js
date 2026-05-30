/** @format */

const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize(process.env.CS);

sequelize
	.authenticate()
	.then(() => {
		console.log("Authenticate vayo");
	})
	.catch((err) => {
		console.log("error vayo kina ki" + err);
	});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

module.exports = db;
