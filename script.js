// Initialize and add the map
let map;
let activeMarker = null;
let activeCircle = null;
let markers = {};
let circles = {};

// Function to handle location focus
function focusLocation(title) {
    if (markers[title]) {
        // Clear previous active elements
        if (activeMarker) {
            activeMarker.setAnimation(null);
        }
        if (activeCircle) {
            activeCircle.setOptions({ fillOpacity: 0.35 });
        }
        
        // Pan to the marker
        map.panTo(markers[title].getPosition());
        map.setZoom(16);

        // Highlight the marker and circle
        markers[title].setAnimation(google.maps.Animation.BOUNCE);
        activeMarker = markers[title];
        
        if (circles[title]) {
            circles[title].setOptions({ fillOpacity: 0.65 });
            activeCircle = circles[title];
        }

        // Update the right panel
        document.querySelector("#right .text").textContent = "Selected Location: " + title;
    }
}

window.initMap = function() {
    console.log('initMap function called');
    // Check if the map element exists
    const mapElement = document.getElementById("map");
    if (!mapElement) {
        console.error("Map container not found");
        return;
    }
    console.log('Map element found:', mapElement);

    // Center point for the map
    const centerPoint = { lat: 12.868845, lng: 77.616168 };
    
    // The map, centered at the calculated center
    map = new google.maps.Map(mapElement, {
        zoom: 15,
        center: centerPoint,
        styles: [
            {
                "featureType": "all",
                "elementType": "geometry",
                "stylers": [{"color": "#242f3e"}]
            },
            {
                "featureType": "all",
                "elementType": "labels.text.stroke",
                "stylers": [{"lightness": -80}]
            },
            {
                "featureType": "administrative",
                "elementType": "labels.text.fill",
                "stylers": [{"color": "#746855"}]
            },
            {
                "featureType": "administrative.locality",
                "elementType": "labels.text.fill",
                "stylers": [{"color": "#d59563"}]
            },
            {
                "featureType": "water",
                "elementType": "geometry",
                "stylers": [{"color": "#17263c"}]
            },
            {
                "featureType": "water",
                "elementType": "labels.text.fill",
                "stylers": [{"color": "#515c6d"}]
            }
        ]
    });

    // Define locations with their specific coordinates and properties
    const locations = [
        {
            position: { lat: 12.8677991, lng: 77.6166843 },
            title: "danger-zone",
            icon: {
                url: "gpp_maybe_24dp_EA3323_FILL0_wght400_GRAD0_opsz24.png",
                scaledSize: new google.maps.Size(30, 30)
            },
            circle: {
                fillColor: '#FF0000',
                fillOpacity: 0.35,
                strokeColor: '#FF0000',
                strokeWeight: 2,
                radius: 100 // meters
            }
        },
        {
            position: { lat: 12.872588976340959, lng: 77.61733784560617 },
            title: "Unauthorized Access",
            icon: {
                url: "brightness_alert_24dp_FFFF55_FILL0_wght400_GRAD0_opsz24.png",
                scaledSize: new google.maps.Size(30, 30)
            },
            circle: {
                fillColor: '#FFFF00',
                fillOpacity: 0.35,
                strokeColor: '#FFFF00',
                strokeWeight: 2,
                radius: 100
            }
        },
        {
            position: { lat: 12.86884503761431, lng: 77.6181434215831 },
            title: "Medical Emergency",
            icon: {
                url: "medical_services_24dp_EA3323_FILL0_wght400_GRAD0_opsz24.png",
                scaledSize: new google.maps.Size(30, 30)
            },
            circle: {
                fillColor: '#FF0000',
                fillOpacity: 0.35,
                strokeColor: '#FF0000',
                strokeWeight: 2,
                radius: 100
            }
        },
        {
            position: { lat: 12.871790608762586, lng: 77.61540669967309 },
            title: "Lost and Found",
            icon: {
                url: "question_mark_24dp_5985E1_FILL0_wght400_GRAD0_opsz24.png",
                scaledSize: new google.maps.Size(30, 30)
            }
        }
    ];

        // Create markers and circles for each location
    locations.forEach(location => {
        // Create marker
        const marker = new google.maps.Marker({
            position: location.position,
            map: map,
            title: location.title,
            icon: location.icon
        });
        markers[location.title] = marker;

        // Add click listener to marker
        marker.addListener("click", () => focusLocation(location.title));

        // Create circle only if the location has circle configuration
        if (location.circle) {
            const circle = new google.maps.Circle({
                map: map,
                center: location.position,
                ...location.circle
            });
            circles[location.title] = circle;
            
            // Add click listener to circle
            circle.addListener("click", () => focusLocation(location.title));
        }
    });

    // Add click listeners to dispatch buttons
    document.querySelectorAll('#buttons button:first-child').forEach(button => {
        const profileDiv = button.closest('#profile');
        const title = profileDiv.querySelector('#user').textContent;
        button.addEventListener('click', () => focusLocation(title));
    });

    // Add error handling
    window.gm_authFailure = function() {
        const mapDiv = document.getElementById('map');
        mapDiv.innerHTML = '<div style="text-align: center; padding: 20px; color: white;">Error loading Google Maps. Please check your API key.</div>';
    };
}