# Quant Explorer: Alpha Trail

A slide-style story game by Satyaki Das (Educator, Innovation in Education). Riya and Arjun sold their trekking startup and start Summit Capital, a small quant fund. Meera (statistician), Kabir (trader) and Sneha (risk) join along the way.

Every problem they hit is a checkpoint told as a team chat: the team discusses it, you vote on the answer in a chat poll, then a live chart beside the chat changes with each build step. Then comes an activity on the right panel: match the columns, a 50-50 choice, select every correct option, or click the right column of a chart (up to 20 bonus points). Definitions pop up as cards in the chat and collect in a searchable Glossary tab. A short lesson follows, with formulas, a note and, for many checkpoints, a lab with sliders to play with.

37 checkpoints cover 11 lectures:

- Statistics 1–6: data types, mean/median/mode, spread, quartiles and outliers, random variables, probability rules, conditional probability, Bayes, PMF/PDF/CDF, expected value, Bernoulli and Binomial, Uniform and Normal, z-scores, skewness and kurtosis, sampling, LLN, CLT, estimators, confidence intervals, correlation, regression, R², regression assumptions, joint/marginal/conditional distributions, covariance matrices, in-sample vs out-of-sample and look-ahead bias.
- Finance 1–5: markets and participants, order books and liquidity, arithmetic vs log returns, fat tails and volatility, diversification, the efficient frontier, risk premium, CAPM and beta, futures and options, moneyness and Black-Scholes.

Files: `index.html` (layout and styles), `data.js` (all story, polls, charts and lessons), `talk.js` (the detailed, plain-language chat for every checkpoint), `acts.js` (activities and extra definitions), `game.js` (engine and SVG chart renderer), `img/` (scenes). Progress is saved in the browser. Best played full screen in landscape.
