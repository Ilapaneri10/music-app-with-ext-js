<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html>
<head>
    <title>Music App</title>

    <style type="text/css">
        body {
            background-image: url('js/app/resources/electric-guitar-with-neon-light.jpg');
            background-size: cover;
            background-repeat: no-repeat;
            background-attachment: fixed;
            background-position: center;
        }

        
        .funky-login-window .x-window-header {
            background-color: #000000 !important;
            border-bottom: 1px solid #0000ff; 
        }

        .funky-login-window .x-window-header .x-title-text {
            color: #000000; 
            text-shadow: none; 
        }

        .funky-login-body {
            background-color: #000000 !important; /* Black body */
            backdrop-filter: none; 
            color: #e0e0e0; 
        }

        .funky-login-body .x-form-item-label {
            color: #000000; 
            text-shadow: none; 
            font-weight: bold;
        }

        .funky-login-body .x-form-text,
        .funky-login-body .x-form-trigger {
            background-color: rgba(255, 255, 255, 0.1); 
            border: 1px solid #0000ff; 
            color: #000000; 
            font-weight: bold; 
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
            color: #ffffff !important; 
            font-weight: bold !important;
            text-shadow: 0 0 5px #ffffff; 
        }

        /* Frosted Glass Admin Dashboard Styles */
        .funky-dashboard .x-tab-bar {
            background-color: rgba(255, 255, 255, 0.5) !important;
            border-bottom: 1px solid #007bff;
        }

        .funky-dashboard .x-tab-bar .x-tab {
            background-color: rgba(255, 255, 255, 0.3) !important;
        }

        .funky-dashboard .x-tab-bar .x-tab-active {
            background-color: rgba(255, 255, 255, 0.7) !important;
        }

        .funky-dashboard .x-tab-bar .x-tab-inner {
            color: #000;
            font-weight: bold;
        }

        .funky-dashboard .x-panel-body {
            background-color: rgba(255, 255, 255, 0.5) !important;
            backdrop-filter: blur(5px);
        }

        .funky-dashboard .x-grid-header-ct {
            background-color: rgba(255, 255, 255, 0.5) !important;
            border-bottom: 1px solid #007bff;
        }

        .funky-dashboard .x-grid-header-ct .x-column-header-text {
            color: #000;
            font-weight: bold;
        }

        .funky-dashboard .x-grid-item {
            background-color: rgba(255, 255, 255, 0.3) !important;
            color: #000;
            font-weight: bold;
        }

        .funky-dashboard .x-grid-item-alt {
            background-color: rgba(255, 255, 255, 0.2) !important;
        }

        .funky-dashboard .x-grid-item-over {
            background-color: rgba(0, 123, 255, 0.3) !important;
        }

        .funky-dashboard .x-grid-item-selected {
            background-color: rgba(0, 123, 255, 0.5) !important;
        }
    </style>

    <!-- Ext JS CSS -->
    <link rel="stylesheet" type="text/css" href="js/lib/ext-7.8.0/build/classic/theme-classic/resources/theme-classic-all.css">
    <script type="text/javascript" src="js/lib/ext-7.8.0/build/classic/theme-classic/theme-classic.js"></script>
    <!-- Ext JS Library -->
    <script type="text/javascript" src="js/lib/ext-7.8.0/build/ext-all.js"></script>

    <!-- Application -->
    <script type="text/javascript" src="js/app/app.js"></script>
</head>
<body></body>
</html>
