# truck-planner
# Rolling Tacos — Food Truck Weather Planner

## What it does
Pick a target city and the number of upcoming days to check the daily high temperature and rain probability so we can decide where to park the food truck this week.

## What each input changes
- **City**: Updates the `latitude` and `longitude` coordinates in the API request URL to match the selected city.
- **Days**: Sets the `forecast_days` parameter (from 1 to 16), controlling how many daily forecast rows are returned and displayed.

## API
- **Open-Meteo Weather Forecast API**: https://open-meteo.com/en/docs

## Live site
https://dcavins53-coder.github.io/food-truck-site/