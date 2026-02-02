

function submitForm() {
    
	event.preventDefault();
	let myForm = document.getElementById("admissionForm");
    var data = new FormData(myForm);
	$("#form-submit").html('Submitting..').attr('disabled');
	$.ajax({
		url: 'source/form_submit.php',
		type: 'POST',
		data: data,
		dataType: 'JSON',
		contentType: false,
		processData: false,
		beforeSend: function(){
		},
		success: function (data) {
			$("#msgDiv").html('').html(data.msg);
			$("#msgDiv").addClass('msg');
			$("#form-submit").html('Submit').removeAttr('disabled','disabled');
			if(data.response === "e"){
			    $("#admissionForm")[0].reset();
				$("#btn-refresh").trigger("click");
			}
			else if(data.response === "s"){
				$("#admissionForm")[0].reset();
				window.location.href = "https://www.thavertech.com/thanks.html";
			}
		}
	});
}
