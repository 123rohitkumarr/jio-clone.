// Form Validate Code

$(document).ready(function() {
	$('#demo').on('Recharge', function() {
		var mn  = $('#mn').val();
		var am = $('#am').val();
	
		if(mn  == '') {
			$('#mn').text('Please enter correct mobile number ');
			$('#mn').hide(5000);
			return false;
		}else if(am== '') {
			$('#am').text('Please enter amount again ');
			return false;
		}else{

			$('#Recharge').show(5000, function() {
				$('#Recharge').text('Your Recharge completed successfully');
			})
			return false;
		}
