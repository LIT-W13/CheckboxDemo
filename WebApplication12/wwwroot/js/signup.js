$(() => {
    $("input").on("input", function () {
        ensureFormValidity();
    });

    //$("form").on('submit', function () {
    //    $("#signup").prop('disabled', false);
    //});

    $("#color-select").on('change', function () {
        ensureFormValidity();
    });

    $("#age").on('input', function () {
        let age = $("#age").val();
        if (!isValidAge(age)) {
            return;
        }
        age = Number(age);
        if (age > 50) {
            $("#signup").prop('checked', true);
            $("#signup").prop('disabled', true);
            $("form").append("<input type='hidden' id='chk-hidden' value='true' name='signuptonewsletter' />");
        }
        else {
            $("#signup").prop('disabled', false);
            $("#chk-hidden").remove();
        }


    })

    function ensureFormValidity() {
        const name = $("#name").val().trim();
        const ageValue = $("#age").val().trim();

        const isNameValid = name.length > 0;
        const isAgeValid = isValidAge(ageValue);
        const selectColorOption = $("#color-select").val();

        const isFormValid = isNameValid && isAgeValid && selectColorOption !== "-1";

        $(".btn-primary").prop("disabled", !isFormValid);
    }

    function isValidAge(age) {
        const ageNumber = Number(age);

        return (
            age !== "" &&
            Number.isInteger(ageNumber) &&
            ageNumber >= 0 &&
            ageNumber <=75
        );
    }
});