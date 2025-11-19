<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html>
<head>
    <title>Music App</title>

    <style type="text/css">
        /* Global Body Background */
        body {
            background-image: url('js/app/resources/electric-guitar-with-neon-light.jpg');
            background-size: cover;
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-position: center;
        }

        /* Funky Login Window Styles - Final Adjustments */
        .funky-login-window .x-window-header {
            background-color: #000000 !important; /* Black header */
            border-bottom: 1px solid #0000ff; /* Blue border */
        }

        .funky-login-window .x-window-header .x-title-text {
            color: #000000; /* Black for Login title */
            text-shadow: none; /* Remove text shadow for black text */
        }

        .funky-login-body {
            background-color: #000000 !important; /* Black body */
            backdrop-filter: none; /* Remove blur for solid background */
            color: #e0e0e0; /* Light grey text for readability */
        }

        .funky-login-body .x-form-item-label {
            color: #000000; /* Black for Username/Password labels */
            text-shadow: none; /* Remove text shadow for black text */
            font-weight: bold; /* Make labels bold */
        }

        .funky-login-body .x-form-text,
        .funky-login-body .x-form-trigger {
            background-color: rgba(255, 255, 255, 0.1); /* Lighter input background for contrast */
            border: 1px solid #0000ff; /* Blue border */
            color: #000000; /* Black text inside the input fields */
            font-weight: bold; /* Bold text inside the input fields */
        }

        .funky-login-body .x-btn {
            background-color: #0000ff; /* Blue button */
            border-color: #0000ff;
            color: #fff;
            text-shadow: 0 0 3px #fff;
        }

        .funky-login-body .x-btn:hover {
            background-color: #0000e6; /* Darker blue on hover */
            border-color: #0000e6;
        }

        .funky-login-body .link-forgot-password {
            color: #0000ff; /* Blue link */
        }

        .funky-login-body .x-component-docked {
            color: #ffffff !important; /* White for Welcome message */
            font-weight: bold !important;
            text-shadow: 0 0 5px #ffffff; /* White glow */
        }

        /* Funky Main Panel Styles */
        .funky-main-panel .x-panel-header {
            background-color: rgba(0, 0, 0, 0.5) !important; /* Semi-transparent black */
            border-bottom: 1px solid #0000ff; /* Blue border */
        }

        .funky-main-panel .x-panel-header .x-title-text {
            color: #ffffff; /* White text */
            text-shadow: 0 0 3px #ffffff;
            font-weight: bold;
        }

        .funky-main-panel .x-panel-body {
            background-color: rgba(0, 0, 0, 0.5) !important; /* Semi-transparent black */
            backdrop-filter: blur(5px);
            color: #ffffff; /* White text */
            font-weight: bold;
        }

        .funky-main-panel .x-toolbar {
            background-color: rgba(0, 0, 0, 0.5) !important; /* Semi-transparent black */
            border-bottom: 1px solid #0000ff; /* Blue border */
        }

        .funky-main-panel .x-toolbar .x-btn {
            background-color: #0000ff; /* Blue button */
            border-color: #0000ff;
            color: #fff;
            text-shadow: 0 0 3px #fff;
        }

        .funky-main-panel .x-toolbar .x-btn:hover {
            background-color: #0000e6; /* Darker blue on hover */
            border-color: #0000e6;
        }

        /* Funky Grid Styles */
        .funky-grid .x-grid-header-ct {
            background-color: rgba(0, 0, 0, 0.5) !important; /* Semi-transparent black */
            border-bottom: 1px solid #0000ff; /* Blue border */
        }

        .funky-grid .x-grid-header-ct .x-column-header-text {
            color: #ffffff; /* White text */
            text-shadow: 0 0 3px #ffffff;
            font-weight: bold;
        }

        .funky-grid .x-grid-item {
            background-color: rgba(0, 0, 0, 0.3) !important; /* Lighter semi-transparent black */
            color: #ffffff; /* White text */
            font-weight: bold;
        }

        .funky-grid .x-grid-item-alt {
            background-color: rgba(0, 0, 0, 0.2) !important; /* Even lighter semi-transparent black */
        }

        .funky-grid .x-grid-item-over {
            background-color: rgba(0, 0, 0, 0.6) !important; /* Darker semi-transparent black on hover */
        }

        .funky-grid .x-grid-item-selected {
            background-color: rgba(0, 0, 255, 0.7) !important; /* Semi-transparent blue on selection */
        }
    </style>

    <!-- Ext JS CSS -->
    <link rel="stylesheet" type="text/css" href="js/lib/ext-7.8.0/build/classic/theme-neptune/resources/theme-neptune-all.css">
    <script type="text/javascript" src="js/lib/ext-7.8.0/build/classic/theme-neptune/theme-neptune.js"></script>
    <!-- Ext JS Library -->
    <script type="text/javascript" src="js/lib/ext-7.8.0/build/ext-all.js"></script>

    <!-- Application -->
    <script type="text/javascript" src="js/app/app.js"></script>
</head>
<body></body>
</html>
