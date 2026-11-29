// used instead of an inline onsubmit handler, which helmet would block
document.querySelectorAll(".delete-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
        if (!confirm("Are you sure you want to delete this item? This cannot be undone.")) {
            event.preventDefault(); // cancel the delete
        }
    });
});
