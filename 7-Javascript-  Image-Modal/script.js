var img = document.getElementById('img');
var button = document.getElementById('button');
var imgBig = document.getElementById('imgBig');
var divBig = document.getElementById('divBig');
var x = document.getElementById('x');
button.onclick = function()
{
	this.classList.add('hidden');
	img.classList.add('hidden');
	imgBig.classList.remove('hidden');
	divBig.classList.remove('hidden');
}
x.onclick = function()
{
	imgBig.classList.add('hidden');
	divBig.classList.add('hidden');
	button.classList.remove('hidden');
	img.classList.remove('hidden');	
}