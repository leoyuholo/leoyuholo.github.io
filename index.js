#!/usr/bin/env node
var jade = require('jade'),
	fs = require('fs'),
	md = require('markdown').markdown.toHTML;

var inputFile = './index.jade',
	outputFile = './index.html',
	locals = {},
	options = {};

options.pretty = true;

locals = {
	title: 'Leo Yu Ho, Lo',
	description: 'Hello! I am Leo, a freelance programmer based at Hong Kong. Feel free to contact me via email: leoyuholo@gmail.com or visit https://github.com/leoyuholo',
	contacts: {
		email: 'leoyuholo@gmail.com',
		github: 'leoyuholo',
		gdoc: {
			href: 'https://docs.google.com/spreadsheet/viewform?formkey=dHJKY1JGVUZHRnRHamRHZXQtaVdiRnc6MQ',
			text: 'Or click here to leave me a message'
		}
	}
};

locals.md = md;
locals.date = new Date().toDateString();

locals.previous = [
	{
		title: '#1',
		content: 'Google: [google](google.com)'
	}
];

locals.about = '[about](#about)';

options._ = locals;

fs.writeFileSync(outputFile, jade.renderFile(inputFile, options));
