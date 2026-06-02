function bookTicket() {

    let moviePrice = document.getElementById("movie").value;
    let tickets = document.getElementById("tickets").value;

    let total = moviePrice * tickets;

    document.getElementById("result").innerHTML =
        "Booking Successful! Total Amount = ₹" + total;
}