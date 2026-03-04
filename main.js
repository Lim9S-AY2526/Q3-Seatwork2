        function getDiscount(){
        // Declare variables
        let price = document.getElementById("budget").value;
        let discount = Number(price * 0.2).toFixed(2);
        document.getElementById("brands").innerHTML =`
            <div class="container" style="width: 30%;">
                <h3>Recommended Brands</h3>
                <button type="button" class="btn btn-outline mt-3">Acer</button>
                <button type="button" class="btn btn-outline mt-3">Apple</button>
                <button type="button" class="btn btn-outline mt-3">Lenovo</button>
                <br>
                <br>
                <p>Eligible Discount:</P>
                <h1><span class="badge bg-warning">${discount}</span></h1>
            </div> `;

    }

    function getLocation(){
            document.getElementById("location").innerHTML =`
            <div class="container" style="width: 30%;">
            <br>
            <h3>Store Locations</h3>
            <hr>
            <li>
                Greenhills: 3 Eisenhower St., Bgy. Greenhills, San Juan City, Metro Manila
            </li>
            <li> San Juan Baranggay Tibagan: Brgy. Tibagan, San Juan City, Metro Manila</li>
             <li> My Home </li>
            </div> `;
            
        }