#!/usr/bin/env node
var jade = require('jade'),
	fs = require('fs'),
	md = require('markdown').markdown.toHTML;

var inputFile = './index.jade',
	outputFile = './index.html',
	locals = require('./basicinfo.json'),
	options = {};

options.pretty = true;

locals.md = md;
var date = new Date(),
	monthMapping = [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December'];
locals.date = monthMapping[date.getMonth()] + ', ' + date.getFullYear();

locals.previous = fs.readdirSync('./previous').map(function (filename) {
	return fs.readFileSync('./previous/' + filename, {encoding: 'utf-8'});
}).reverse();

locals.about = fs.readFileSync('about.md', {encoding: 'utf-8'});

options._ = locals;

fs.writeFileSync(outputFile, jade.renderFile(inputFile, options));
