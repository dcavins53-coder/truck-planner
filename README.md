# truck-planner
# Food Truck Weather Planner

## What it does
Pick a target city in Louisiana—starting with Oakdale, LA—and the number of upcoming days to check the daily high temperature and rain probability so we can decide where to park the food truck this week.

## What each input changes
- **City**: Updates the `latitude` and `longitude` coordinates in the API request URL to match the selected city (for example, `latitude=30.82&longitude=-92.66` for Oakdale, LA, plus nearby stops like Lake Charles, Alexandria, and Lafayette).
- **Days**: Sets the `forecast_days` parameter (from 1 to 16), controlling how many daily forecast rows are returned and displayed.

## API
- **Open-Meteo Weather Forecast API**: https://proxy-key2-1.onrender.com

## Live site
 https://dcavins53-coder.github.io/truck-planner/