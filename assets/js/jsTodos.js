// Check Off Specific Todos By Clicking the green checkmark
$("ul").on("click", "span.check", function(event){
	$(this).parent().toggleClass("completed");
	event.stopPropagation();
});


//CLICK ON X TO DELETE TODO
$("ul").on("click", "span.delete", function(event) {
	$(this).parent().fadeOut(500, function() {
		$(this).remove();
	});
	event.stopPropagation();
});

$("input[type='text'").keypress(function(event) {
	if(event.which === 13) {
		//grabbing todo text from input
		var todoText = $(this).val();
		//clear out the input
		$(this).val("");
		//create a new li and add to ul
		$("ul").append("<li><span class='delete'><i class='fa fa-trash'></i></span><span class='check'><i class='fa fa-check'></i></span> " + todoText + "</li>");
	}
});

$(".fa-plus").click(function(){
	$("input[type='text'").fadeToggle();
});