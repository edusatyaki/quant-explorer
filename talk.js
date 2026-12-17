// Detailed, plain-language chat. One entry per checkpoint: d = story lines, s = build-step lines.
// Same order and count as data.js; null keeps the original line.
const TALK=[];
// 0 Types of data
TALK[0]={d:[null,
`We sold HimalayanTreks, our trekking company. With that money we are starting a small investment fund that makes decisions using data and maths, which people call a "quant fund". Meera, welcome! You are our statistician, the person who makes sure we read numbers correctly.`,
`Happy to be here! I've already downloaded a spreadsheet with information on 500 companies listed on the stock exchange. Each column holds a different kind of information: the company's sector, its credit rating, its share price, how many shares were traded, and so on. Before we calculate anything, we have to understand what kind of data each column is.`,
`Arjun here. Honestly, can't I just take the average of every column and call it a day? 😅`,
`No! Think about the "Sector" column. It holds words like IT, Banking or Pharma. There's no such thing as the average of IT and Banking. And "Rating" (AAA, AA, A…) has an order, since AAA is better than AA, but the gap between AAA and AA isn't a fixed amount, so averaging ratings makes no sense either. Different types of data allow different maths.`,
`Another question: are these 500 companies every company that exists, or just some of them?`,
`Just some. India has about 5,000 listed companies and we picked 500 of them. The full group of 5,000 is called the population. The 500 we actually looked at are a sample. Remember this, because it means every number we calculate is only an estimate of the truth for all 5,000.`],
s:[
`Step 1: go through every column and give it a type. Categorical (or nominal) means labels with no order, like sector. Ordinal means labels with an order but uneven gaps, like ratings. Interval means numbers with equal gaps but no true zero, like temperature in °C. Ratio means numbers with equal gaps AND a true zero, like price.`,
`Take price. It has a true zero: ₹0 really means "nothing at all". That makes it ratio data, so it's fair to say ₹400 is exactly twice ₹200. Compare temperature: 20°C is NOT "twice as hot" as 10°C, because 0°C doesn't mean "no heat". That's the difference between ratio and interval data.`,
`So averages only make sense for interval and ratio columns, the ones that are real measured numbers. For a label column like sector, the right summary is a count: how many companies are IT, how many are Banking, and so on. Those counts are called frequencies.`,
`And because we only looked at 500 of the 5,000 companies, any average we compute describes the sample. We use it to estimate the true value for the whole population. A number that describes a sample is called a statistic; the true population value is called a parameter.`]};
// 1 Mean median mode
TALK[1]={d:[
`Our practice-trading results are in! (Paper trading means pretending to trade, with no real money.) Over 60 days our average profit was ₹0.79 lakh per day. We're geniuses! 🚀`,
`Hmm. An average can hide a lot. Before we celebrate, show me the profit or loss for each of the 60 days, not just the average.`,
`Here: 60 days. Most days we made or lost a small amount, under ₹1 lakh either way. But on one day a company announced great earnings, its share price jumped, and we made ₹24 lakh in a single day.`,
`That explains it. The mean (the ordinary average) is the total divided by 60, so that one ₹24 lakh day alone adds ₹0.4 lakh to the average. A value far away from all the others is called an outlier. On a typical day we made nowhere near ₹0.79 lakh.`,
`So when I talk to investors, which number should I call our "normal" day?`],
s:[
`Let's plot all 60 days as a histogram: each bar shows how many days fell into a profit range. I'll also mark the mean on the chart. Notice how the single big day sits far out on the right, all alone.`,
`Now the median: sort all 60 days from worst to best and take the middle value. Because it only cares about position, not size, the outlier barely moves it. That's why the median is called "robust". The mode, the most common value, is a third way to describe the centre.`,
`Check: take out the ₹24 lakh day and recompute the mean. It falls to about ₹0.4 lakh, very close to the median. So the gap between the mean and the median was caused entirely by that one lucky day.`,
`Got it. When data has an outlier, I'll report the median as our typical day and mention the big earnings day separately, so investors don't expect ₹0.79 lakh every day.`]};
// 2 Spread
TALK[2]={d:[
`I built two trading strategies, A and B. Both earn an average of +0.5% a day. If the average is the same, they must be equally good, so let's run both with all our money!`,
`Same average, yes. But the average tells you nothing about how bumpy the ride is. Look at how far the individual days wander away from that +0.5%.`,
`Strategy B had a day where it lost 6%. If we had all our money in it that day, investors would panic and pull out. Same average, very different experience.`,
`Exactly. We need a number that measures spread, meaning how scattered the values are. The range (largest minus smallest) is quick but only uses two days. Variance and standard deviation use every single day, so they're more reliable.`],
s:[
`First, plot both strategies on the same scale, so we compare like with like.`,
`Start with the range. A's days run from about −1% to +2%, a range of 3 percentage points. B's run from −6% to +7%, a range of 13 points. B is clearly wilder, but the range depends on just the two most extreme days.`,
`Now the standard deviation. Roughly, it's the typical distance of a day from the average. Square each day's distance from the mean, average those squares (that's the variance), then take the square root to get back to percent. A ≈ 0.6% and B ≈ 2.2%, so B is almost 4 times as volatile. Volatility is the finance word for standard deviation.`,
`So we put more money into A. B can still run, but with a much smaller position, so its big swings can't hurt the whole fund.`]};
// 3 Quartiles and outliers
TALK[3]={d:[null,
`SUMA is normally a ₹412 stock. Did it really jump to ten times its price in one minute?!`,
`Almost certainly not. Someone probably typed an extra zero: 412 became 4120. Traders call this a "fat finger" error. But we can't rely on gut feeling every time. We need a clear rule that decides automatically what counts as an outlier.`,
`Here's the method. Sort all the prices from lowest to highest and cut the list into four equal parts. The cut points are the quartiles: Q1 has 25% of prices below it, Q2 (the median) has 50%, Q3 has 75%. The distance from Q1 to Q3 covers the middle half of the data and is called the interquartile range, or IQR.`,
`And how far outside that middle half does a price have to be before we call it "too far"?`],
s:[
`Here's a box plot. The box runs from Q1 to Q3 (the middle half of the prices) and the line inside it is the median. The whiskers stretch out to the most extreme prices that are still "normal", and dots show outliers.`,
`The common rule, called Tukey's fences: anything below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR is an outlier. Here Q1 = ₹400 and Q3 = ₹420, so IQR = ₹20 and the fences sit at ₹370 and ₹450. ₹4,120 is way beyond the upper fence. The rule works because quartiles, unlike the mean, aren't dragged around by the outlier itself.`,
`So the procedure is: flag the price, confirm with the exchange that it was an error, then remove it. Our data is clean again.`,
`Let's build this check into every data feed, so bad prices get caught automatically before they reach our calculations. 👏`]};
// 4 Random variables
TALK[4]={d:[
`Meera, simple question: what will SUMA's return be tomorrow? (Return means the percentage gain or loss in the price.)`,
`Nobody can know the exact number in advance. What we CAN do is list all the values it could take and say how likely each one is. That's how statisticians handle uncertainty.`,
`Like rolling a die? You can't know which face will come up, but you know there are six faces and each has a 1 in 6 chance.`,
`Exactly. A random variable is a rule that assigns a number to each possible outcome of something uncertain. For a die it's the face shown, 1 to 6. For a stock it's tomorrow's return. The list of values together with their probabilities is called the variable's distribution.`,
`So tomorrow's return is a random variable. We can't predict it exactly, but our job is to understand how it behaves: which values are common, which are rare.`],
s:[
`Here's a simple example. Count how many of next week's 5 trading days SUMA closes higher. That count is a random variable, and it can only be 0, 1, 2, 3, 4 or 5.`,
`Assume each day is like a fair coin flip: a 50% chance of up, 50% down, and each day independent of the others. Then we can calculate exactly how likely each count is. Each bar on the chart shows one count and its probability.`,
`So 2 or 3 up-days are the most likely outcomes, each about 31%. Zero up-days or all five are rare: about 3% each, since 0.5⁵ = 1/32.`,
`That's the kind of map we'll keep building: every possible outcome plus how likely it is. It turns "we don't know" into "here is what to expect".`]};
// 5 Probability axioms
TALK[5]={d:[
`Today's numbers: the chance SUMA goes up is 0.55 (55%), and the chance the Nifty index goes up is 0.6 (60%). So the chance that at least one of them goes up is 0.55 + 0.6 = 1.15? 🤔`,
`A probability can never be bigger than 1, because 1 means "certain". So something has gone wrong. Probabilities follow a few basic rules called the axioms, and adding like that breaks one of them.`,
`Let's start properly. First, list every outcome that could happen. That complete list is called the sample space.`,
`For two stocks that can each go up or down, there are four outcomes: both up, SUMA up and Nifty down, SUMA down and Nifty up, and both down.`,
`Right. And on 45% of days, SUMA AND Nifty both go up. When you added 0.55 and 0.6, those days were counted twice, once inside each number. That's why you went past 1.`],
s:[
`Let's draw it as a Venn diagram. One circle is "SUMA up" (event A), the other is "Nifty up" (event B). The overlap in the middle is the days when both go up.`,
`The addition rule fixes the double counting: P(A or B) = P(A) + P(B) − P(both). That gives 0.55 + 0.60 − 0.45 = 0.70. So on 70% of days, at least one of them goes up.`,
`The leftover days are the complement: everything outside both circles, meaning both go down. Its probability is 1 − 0.70 = 0.30, or 30% of days.`,
`Lesson noted: first be clear about the outcomes and the rules, then do the arithmetic.`]};
// 6 Conditional probability
TALK[6]={d:[
`SUMA goes up on 55% of all days. But here's what I really want to know: on days when Nifty goes up, does SUMA go up more often than that?`,
`That's called a conditional probability, written P(SUMA up | Nifty up). Read the vertical bar as "given that". So it's the chance SUMA goes up, given that we already know Nifty went up.`,
`And if the answer still comes out at 55%, then knowing what Nifty did tells us nothing new about SUMA?`,
`Yes. That situation is called independence: one event gives no information about the other. If the answer is higher than 55%, the two are linked, and we can use Nifty as a clue about SUMA.`],
s:[
`Here's the trick. Ignore every day when Nifty went down and keep only the Nifty-up days. Those days become our whole world now. That's what "given" means: we shrink the sample space.`,
`The formula: P(SUMA up | Nifty up) = P(both up) ÷ P(Nifty up) = 0.45 ÷ 0.60 = 0.75. So on 75% of the days when Nifty rises, SUMA rises too.`,
`75% is well above the usual 55%, so the two are NOT independent. If they were, the chance of both going up would simply be the two probabilities multiplied: 0.55 × 0.60 = 0.33. The real figure is 0.45, much higher than 0.33.`,
`So Nifty's direction is useful information for predicting SUMA. We'll use it in our models.`]};
// 7 Bayes
TALK[7]={d:[null,
`My crash detector catches 90% of all market crashes. It just fired for tomorrow. Sell everything now!!`,
`Wait. Before you act, I need one more number: how often does it fire on days when there's NO crash?`,
`About 10% of normal days. And real crashes are rare, roughly 2% of all days.`,
`Then most of its alarms are false. "Catches 90% of crashes" is P(signal | crash), the chance of an alarm given a crash. What we actually need is the reverse, P(crash | signal), the chance of a crash given an alarm. Bayes' theorem converts one into the other.`],
s:[
`Easiest way to see it: imagine 1,000 trading days. 2% of them, so 20 days, are crash days. The other 980 are normal days.`,
`The signal fires on 90% of the 20 crash days, which is 18 true alarms. It also fires on 10% of the 980 normal days, which is 98 false alarms. Altogether it fires 18 + 98 = 116 times.`,
`So when the alarm goes off, the chance there's really a crash is 18 ÷ 116 ≈ 15.5%. That's far from 90%! Because crashes are so rare to begin with (this is called the base rate), false alarms outnumber true ones.`,
`So when the signal fires, we buy a little protection. We don't sell everything.`]};
// 8 Discrete vs continuous
TALK[8]={d:[
`What's the probability that SUMA returns exactly 1.2345% tomorrow?`,
`Practically zero. A return can be any number with endless decimals: 1.2345%, 1.23451%, 1.234512%… With infinitely many possible values, any single exact value has essentially no chance. For measurements like this, we ask about ranges instead, such as "between 1% and 2%".`,
`But the number of trades we make tomorrow is different. That can be exactly 3, and it can't be 3.7.`,
`Right. Values you can count (0, 1, 2, 3…) are discrete, and we describe them with a probability mass function, or PMF, which gives each value its own probability. Values you measure on a smooth scale are continuous, and we describe them with a probability density function, or PDF, a curve.`],
s:[
`Discrete example: how many trades we make tomorrow. Each bar is the probability of one exact count, and all the bars add up to 1.`,
`Continuous example: tomorrow's return. Instead of bars, there's a smooth curve called the density. The height of the curve on its own is NOT a probability. It just shows where values are more or less concentrated.`,
`For continuous data, probability is the area under the curve over a range. The shaded area between 0% and 1% is about 0.34, so there's roughly a 34% chance tomorrow's return falls in that range. The total area under the whole curve is always 1.`,
`Bars for things we count, areas for things we measure. Easy!`]};
// 9 CDF
TALK[9]={d:[
`I want a safety rule: if we lose more than 2% in a day, we stop trading for that day. How often would that rule kick in?`,
`We need the probability that the return is less than or equal to −2%, written P(return ≤ −2%). There's a curve made exactly for "less than or equal to" questions: the cumulative distribution function, or CDF.`,
`So instead of working out an area under the curve every time, I can just read one number off a chart?`,
`Yes. The CDF, written F(x), tells you the probability of getting a value at or below x. It starts at 0 on the far left and climbs to 1 on the far right. To answer your question, read its height at x = −2%.`],
s:[
`Here's the CDF of daily returns. It always rises from 0 to 1 because, as x grows, more and more of the possible outcomes are "at or below x".`,
`At −2% the curve reads 0.023. So about 2.3% of days have a loss of 2% or worse. With around 252 trading days in a year, that's 0.023 × 252 ≈ 6 days a year when our stop rule would trigger.`,
`It also gives intervals easily. The chance the return lands between −1% and +1% is F(1%) − F(−1%) ≈ 0.68. Subtracting two CDF readings gives the probability of falling between them.`,
`Six stop days a year is acceptable. We keep the rule.`]};
// 10 Expected value
TALK[10]={d:[
`New idea: a trade around a company's earnings announcement. There's a 30% chance we make ₹10 lakh, a 50% chance we make ₹1 lakh, and a 20% chance we lose ₹12 lakh.`,
`Two of the three outcomes make money, and they cover 80% of the cases. Sounds like a good trade?`,
`Careful. How often we win isn't the whole story; how much we win or lose matters just as much. The fair way to judge it is the expected value: multiply each outcome by its probability and add the results. It's what the trade earns on average if we repeat it many times.`,
`We also need its risk. The variance of a distribution is the probability-weighted average of the squared distance between each outcome and the expected value. Its square root, the standard deviation σ, tells us how far a single result usually lands from that average.`],
s:[
`Each bar is one possible outcome of the trade, and its height is the probability of that outcome.`,
`Expected value: E[X] = 0.3 × 10 + 0.5 × 1 + 0.2 × (−12) = 3 + 0.5 − 2.4 = +₹1.1 lakh. So on average, each time we do this trade, we gain about ₹1.1 lakh.`,
`Variance: for each outcome, take (outcome − 1.1), square it, multiply by its probability, and add everything up: Var = Σ pᵢ(xᵢ − 1.1)² ≈ 59. The square root gives σ ≈ ₹7.7 lakh. So any single trade can swing about ₹7.7 lakh away from the ₹1.1 lakh average. That's a lot of risk for a small edge.`,
`Positive on average, but very risky each time. So we do it with small amounts and many times, letting the average work in our favour.`]};
// 11 Binomial
TALK[11]={d:[null,
`Hi everyone, I'm Kabir. I used to be a market maker, a trader who buys and sells all day to keep markets running. I hear we have a trading signal that's right 55% of the time?`,
`Yes! Each trade either wins or loses, nothing in between. Next month we plan to take 20 trades.`,
`A single experiment with only two outcomes, win or lose, is called a Bernoulli trial. If we repeat it n times independently, with the same win chance p each time, the total number of wins follows a Binomial distribution. Here n = 20 and p = 0.55.`,
`Then here's my question for the quants: how likely is a LOSING month, meaning 9 wins or fewer out of 20?`],
s:[
`The Binomial formula: P(exactly k wins) = C(20, k) × 0.55ᵏ × 0.45²⁰⁻ᵏ. C(20, k) counts the number of different orders in which k wins can happen in 20 trades. The other two parts are the chance of k wins and of (20 − k) losses.`,
`Add up the probabilities for 0, 1, 2… up to 9 wins (the shaded bars) and you get about 25%. So even with a genuine edge, roughly one month in four will be a losing month, just because of luck.`,
`If we took 200 trades a month instead of 20, the chance of a losing month drops to about 8%. More trades let the 55% edge show through the noise.`,
`So more independent bets give more reliable results month to month. Noted. 📈`]};
// 12 Uniform and normal
TALK[12]={d:[
`For our market simulator, I'll generate random daily returns, with every value between −3% and +3% equally likely.`,
`That's called a uniform distribution: flat, with every value in the range equally likely. It would mean a −2.9% day is just as common as a +0.1% day. Real markets aren't like that. Most daily returns are small and close to zero.`,
`Exactly. Small moves happen all the time, big moves are rare. If you draw that, you get a bell shape.`,
`That bell is the Normal distribution, also called the Gaussian. It's symmetric around its centre, and two numbers describe it completely: the mean μ (where the centre is) and the standard deviation σ (how wide it is).`],
s:[
`Uniform: a flat line. Every return between −3% and +3% has the same density, and nothing outside that range can happen at all.`,
`Normal: a bell shape with its peak at the mean μ = 0. Returns near zero are the most common, and the further you go from zero, the rarer they get.`,
`The famous 68–95–99.7 rule: in a Normal distribution, about 68% of values fall within 1σ of the mean, 95% within 2σ, and 99.7% within 3σ. With σ = 1%, about 95% of days fall between −2% and +2%.`,
`Switching the simulator to Normal returns. ✅`]};
// 13 z-scores
TALK[13]={d:[
`Big day! SUMA rose 3% and NDRA rose 5%. Obviously NDRA had the more unusual move.`,
`Not so fast. NDRA is a wild stock: its typical daily move (σ) is 3%. SUMA is calm, with σ = 1%. A 5% move is ordinary for NDRA but huge for SUMA.`,
`So the fair comparison is to measure each move in units of that stock's own normal volatility?`,
`Yes. That's a z-score: z = (value − mean) ÷ standard deviation. It tells you how many standard deviations a value is from the average, which puts stocks with different volatility on the same scale. Turning values into z-scores is called standardization.`],
s:[
`SUMA: z = (3 − 0) ÷ 1 = 3.0, so its move was 3 standard deviations. NDRA: z = (5 − 0) ÷ 3 ≈ 1.67, so its move was only 1.67 standard deviations.`,
`On the standard normal curve (mean 0, σ = 1), a value of z = 3 or more is far out in the right tail. That happens on only about 0.13% of days, roughly once every 3 years.`,
`NDRA's z = 1.67 or more happens on about 5% of days, roughly once a month. So SUMA's 3% move is the real news today. 👀`,
`Let's scan every stock each morning and flag any with |z| > 3, meaning more than 3 standard deviations up or down.`]};
// 14 Skew kurtosis
TALK[14]={d:[
`Strategies C and D have the same mean and the same standard deviation. So they must carry the same risk.`,
`Look at the shapes of their distributions. C makes small gains very often but occasionally suffers a big loss. D is the mirror image: frequent small losses and the occasional big win. Same mean and σ, completely different experience.`,
`C is like selling insurance. You collect small payments every month, which is lovely until a hurricane hits and you pay out a fortune. 🌀`,
`So mean and standard deviation aren't enough to describe a shape. Two more numbers help. Skewness measures how lopsided the distribution is. Kurtosis measures how heavy its tails are, meaning how often extreme values happen. Together with the mean and variance, these are called the four moments.`],
s:[
`Negative skew: a long tail stretching out to the left, towards big losses. The rare large losses pull the mean below the median. Strategy C looks like this.`,
`Now kurtosis. These curves all have the same σ, but the fat-tailed one has a taller, narrower peak and thicker tails. It has more quiet days, and more extreme days too. Kurtosis above 3 (the normal's value) means fatter tails than the normal.`,
`So two strategies with the same σ can hide very different crash risk. From now on we check all four: mean, variance, skewness and kurtosis.`]};
// 15 Sampling
TALK[15]={d:[
`I want to know the average return of all 5,000 listed stocks this year. Do we really have to collect data for all 5,000?`,
`Not necessarily. A well-chosen random sample of 50 stocks can give a close estimate. But there's a catch: each random sample gives a slightly different average, depending on which stocks happen to be picked.`,
`So the sample average itself changes from sample to sample? That makes it a random variable too?`,
`Yes, exactly. If we repeated the sampling many times, all those sample averages would form a distribution of their own. That's called the sampling distribution. Its standard deviation, called the standard error, tells us how far a single sample's average typically lands from the truth.`],
s:[
`Population: the returns of all 5,000 stocks. The true average, the population mean, is around 10%.`,
`Now draw a random sample of 50 stocks: its mean is 11.3%. Draw another 50: 8.9%. Another: 10.4%… Each sample gives a different estimate, but they hover around the true 10%.`,
`After 1,000 samples, the sample means pile up in a bell shape centred on 10%, with a standard deviation of about 2.8%. That 2.8% is the standard error. Bigger samples make it smaller.`,
`Random sampling it is. And we'll always report the standard error alongside the estimate.`]};
// 16 LLN
TALK[16]={d:[
`My signal won 8 of its first 10 trades. That makes it an 80% strategy!`,
`Ha. I've seen plenty of "80% strategies" after 10 trades. Most of them turned out to be ordinary. 😏`,
`With only a few trials, the observed win rate jumps around a lot because of luck. As the number of trials grows, it settles closer and closer to the true probability. That's the Law of Large Numbers.`,
`So how many trades do we need before we can trust the win rate?`],
s:[
`Let's simulate a signal that is truly 50/50, no better than a coin. In the first few trades its running win rate swings anywhere from 20% to 80%, purely by chance.`,
`After 2,000 trades, the running win rate stays very close to 50%. The more trials, the closer the average gets to the true value.`,
`So my "80%" after just 10 trades could easily be a plain 50% strategy that had a lucky start. 😬`,
`New rule: no strategy goes live with real money until it has at least a few hundred trades of history.`]};
// 17 CLT
TALK[17]={d:[
`Daily returns aren't normally distributed. So are we allowed to use normal-curve maths at all?`,
`Here's the magic. Take the average of enough independent values, drawn from almost ANY distribution, and that average follows a normal distribution. This is the Central Limit Theorem, one of the most important results in statistics.`,
`Even if the original data is lopsided?`,
`Even if it's lopsided. Let's watch it happen on the chart.`],
s:[
`The parent distribution: a skewed shape, like the profit and loss of individual trades, with lots of small results and a long tail of big ones.`,
`Average just 2 values at a time and plot those averages. The result is still clearly skewed.`,
`Average 30 values at a time: now it's a bell curve! It's also narrower: the spread of the average is σ ÷ √30, smaller than the spread of single values. Averaging smooths out both the shape and the noise.`,
`That's why confidence intervals and tests work for our average returns, even though single returns aren't normal. 🔔`]};
// 18 Estimators
TALK[18]={d:[
`When I calculate volatility from data, I divide by n, the number of days. Meera divides by n − 1. That's basically the same thing, right?`,
`Not quite. Dividing by n is biased: on average it slightly underestimates the true variance, because the sample mean sits closer to the data than the true mean does. Dividing by n − 1 corrects for that. This adjustment is called Bessel's correction.`,
`And to estimate the "centre" of returns, is the mean or the median better?`,
`It depends what we want. A formula that estimates an unknown value from data is called an estimator. We judge estimators on three properties: bias (is it right on average?), efficiency (how much does it vary from sample to sample?) and consistency (does it get closer to the truth as we collect more data?).`],
s:[
`Think of throwing darts at a bullseye, where the bullseye is the true value. Bias is how far the centre of all your throws is from the bullseye. Variance is how scattered the throws are around their own centre.`,
`Dividing by n: the throws are tightly clustered, but the whole cluster sits below the true value. That's biased.`,
`Dividing by n − 1: the cluster is centred right on the true value. That's unbiased. ✅ Between two unbiased estimators, prefer the one with smaller variance, the more efficient one.`,
`Then we use n − 1 everywhere in our code.`]};
// 19 Confidence intervals
TALK[19]={d:[
`Investors keep asking: what's our strategy's average monthly return? My answer: 1.2%.`,
`Then they'll ask, "how sure are you?" A single number sounds more precise than it really is.`,
`Give a range instead: the estimate plus or minus a margin of error. That range is called a confidence interval. It shows both our best guess and how uncertain it is.`,
`We have 36 months of data, and the monthly standard deviation is 3%. So the standard error of the average is SE = σ ÷ √n = 3% ÷ √36 = 3% ÷ 6 = 0.5%.`],
s:[
`95% confidence interval = estimate ± 1.96 × SE = 1.2% ± 1.96 × 0.5% = 1.2% ± 0.98%, which runs from 0.22% to 2.18%. The 1.96 comes from the normal curve: 95% of the area lies within 1.96 standard deviations of the centre.`,
`What "95%" means: if we repeated this whole process many times, each time with new data, about 95% of the intervals we built would contain the true average return. It does NOT mean there's a 95% chance the truth is in this particular interval.`,
`Look at the 20 simulated intervals on the chart: 19 contain the true value and 1 misses it. That one miss is the 5%.`,
`And the whole interval is above 0%, so even the cautious end shows a positive return. Good news for the investor pitch. 🎯`]};
// 20 Correlation
TALK[20]={d:[
`TRKX and NDRA are both IT companies. Their share prices always move together.`,
`"Always" is a strong word. Instead of guessing, let's measure how closely they move together.`,
`I calculated their covariance: it's positive, 2.1. Covariance measures whether two things tend to rise and fall together. But is 2.1 a lot or a little?`,
`You can't tell, because covariance depends on units: measure returns in percent instead of decimals and the number changes completely. Divide the covariance by both standard deviations and you get the correlation coefficient ρ (rho). It always lies between −1 (perfectly opposite) and +1 (perfectly together), with 0 meaning no straight-line relationship.`],
s:[
`Here's a scatter plot. Each dot is one day: its position across is TRKX's return that day, and its height is NDRA's return.`,
`The dots drift upward from left to right: when one rises, the other usually rises too. ρ ≈ 0.75, which is strong but not perfect. Perfect would be ρ = 1, with every dot on one straight line.`,
`A warning: this curve has ρ ≈ 0, yet y is completely determined by x. Correlation only measures STRAIGHT-LINE relationships, and it can completely miss curved ones. Also, correlation does not prove that one thing causes the other.`,
`OK, I'll say "strongly correlated" from now on, not "always". 🙂`]};
// 21 Regression
TALK[21]={d:[
`When Nifty moves 1%, how much does SUMA move on average? I need that number to hedge, meaning to protect our SUMA position by taking an opposite position in Nifty.`,
`I'll just draw a straight line through the scatter plot by eye.`,
`The problem is that everyone's eye draws a slightly different line. The least-squares method picks one exact line: the one that makes the squared vertical misses as small as possible. Fitting a line like this is called simple linear regression.`,
`Why square the misses? Why not just add up the distances?`,
`Three reasons. Squares are always positive, so misses above and below the line can't cancel out. Squaring punishes big misses much more than small ones. And the maths gives a neat, exact formula for the best line.`],
s:[
`Here's the scatter plot: each dot is one month, with Nifty's return across and SUMA's return up.`,
`Least squares gives the line y = α + βx. The slope is β = Cov(x, y) ÷ Var(x) ≈ 1.4, and the intercept is α ≈ 0.3%. β says SUMA moves about 1.4% for every 1% Nifty moves. α is SUMA's average return in a month when Nifty is flat.`,
`The little vertical sticks are residuals: the gap between each actual dot and the line's prediction. The least-squares line is the one that makes the sum of the squared residuals as small as possible.`,
`So to hedge ₹1 crore of SUMA, I short (bet against) about ₹1.4 crore of Nifty. If the market falls, the Nifty short gains roughly what SUMA loses. 👍`]};
// 22 R squared
TALK[22]={d:[
`The regression output says α = 0.3, β = 1.4, R² = 0.62. What do I actually tell Riya?`,
`β: when Nifty moves +1%, SUMA moves about +1.4% on average, so it's more sensitive than the market. α: SUMA's average return in a month when Nifty doesn't move at all, here about 0.3%.`,
`And what's R²?`,
`R² (R-squared) is the share of SUMA's ups and downs that Nifty explains. It runs from 0 (explains nothing) to 1 (explains everything). Whatever isn't explained stays in the residuals, the leftover errors.`],
s:[
`SST, the total sum of squares: how much SUMA's returns vary around their own average in total, before we use Nifty at all.`,
`SSE, the error sum of squares: how much variation is left over in the residuals after we fit the line. This is the part Nifty can't explain.`,
`R² = 1 − SSE ÷ SST = 0.62. So 62% of SUMA's movement is explained by the market. The other 38% is stock-specific: news about SUMA itself, which Nifty knows nothing about.`,
`Nice shortcut: for a regression with only one x variable, R² equals the correlation squared, so ρ = √0.62 ≈ 0.79.`]};
// 23 Assumptions
TALK[23]={d:[null,
`The regression said β = 1.4, and it looked very confident. So why did the hedge fail?`,
`Regression's confidence numbers (standard errors, p-values, intervals) are only valid if certain assumptions hold. The best way to check is to plot the residuals, the leftover errors, against x.`,
`Look: the residuals fan out. When the market barely moves, the errors are small. When the market makes big moves, the errors are huge.`,
`That pattern is called heteroscedasticity, which just means "unequal spread". Linear regression assumes four things: the relationship is a straight line, the errors are independent of each other, the errors have the same spread everywhere (homoscedasticity), and the errors are roughly normal. We broke the third one.`],
s:[
`Our residual plot has a funnel shape: the spread of the errors grows as |x|, the size of the market move, grows. So in volatile weeks, the line's predictions are far less reliable than the output claimed.`,
`For comparison, a healthy residual plot looks like this: a flat, even band of dots around zero, with no pattern, no funnel and no curve.`,
`Fixes: use robust standard errors, which stay honest when the spread varies, or model volatility separately. And re-estimate β using only stressful periods, since that's exactly when a hedge matters most.`,
`From now on, every model review includes a residual plot check. ✅`]};
// 24 Joint marginal conditional
TALK[24]={d:[
`I don't just want to know about SUMA alone or TRKX alone. I want to see the scenarios for both of them at the same time.`,
`That's a joint distribution: it gives the probability of every combination of outcomes. For example, "SUMA down AND TRKX up".`,
`I've built a table for it. Each stock can be Down, Flat or Up, so there are 3 × 3 = 9 combinations.`,
`What I really care about is this: if TRKX is down, how is SUMA likely to behave?`],
s:[
`Here's the joint table. Each cell is P(SUMA = row AND TRKX = column), and all 9 cells add up to 1.`,
`Add up each row and you get the marginal distribution of SUMA: its probabilities on their own, ignoring TRKX. Add up each column and you get TRKX's marginal. They're called "marginal" because they're traditionally written in the margins of the table.`,
`For the conditional distribution given "TRKX Down", keep only the TRKX Down column and divide each cell by that column's total, so the column adds up to 1. Result: P(SUMA Down | TRKX Down) = 60%.`,
`So when TRKX falls, SUMA usually falls with it. That's important for risk, because the two won't protect each other.`]};
// 25 Covariance matrix
TALK[25]={d:[
`We now hold 5 stocks. That makes 10 different pairs, and 10 correlations to keep track of. I keep losing count.`,
`Put them all in a matrix, a grid of numbers. The entry at row i, column j is the correlation between stock i and stock j. If you put covariances in instead, it's the covariance matrix, which has each stock's variance on the diagonal.`,
`Show it as a heatmap, with colours instead of numbers. Then I can spot clusters at a glance.`,
`I want to see which stocks move together and which ones protect us when the others fall.`],
s:[
`Here's the correlation matrix for our 5 stocks as a heatmap. Dark warm colours mean strongly positive correlation, cool colours mean negative. The diagonal is always 1, since every stock is perfectly correlated with itself.`,
`Two clusters stand out: TRKX & NDRA, both IT, with ρ = 0.8, and SUMA & PAHD with ρ = 0.6. GOLD is negatively correlated with most of the others: it tends to go up when they go down.`,
`The matrix is symmetric: the correlation of i with j equals that of j with i, so the top-right half mirrors the bottom-left. With 5 stocks that's 5 × 4 ÷ 2 = 10 unique numbers, not 25.`,
`So GOLD is our shock absorber. 🛡️ It helps exactly when the rest of the portfolio is hurting.`]};
// 26 Backtesting bias
TALK[26]={d:[
`My new strategy has a Sharpe ratio of 4.2 in the backtest! (A backtest replays the strategy on past data. The Sharpe ratio is return divided by risk, and above 1 is considered good.) We're going to be rich! 🤑`,
`4.2? I've never seen a number like that survive real trading. Something is wrong.`,
`Two questions. First: did you tune the strategy's settings on the same data you then tested it on? That's called overfitting, and it flatters results. Second: did the strategy use any information before that information was actually available?`,
`…Oh no. I used each day's closing price to decide the trades at that same day's opening. But at the open, the close hasn't happened yet. 😳`,
`That's look-ahead bias: the backtest used information from the future. In effect, your backtest had a time machine.`],
s:[
`The right way: split the history into two parts. Tune and train the strategy only on the earlier part, the in-sample or training data. Then test it, untouched, on the later part, the out-of-sample or test data. Never let the test data influence any choice.`,
`I fixed the bug, so the strategy now decides at the open using only yesterday's close, and I tuned it on the training period only…`,
`Results: in-sample Sharpe 1.6, out-of-sample Sharpe 0.9. Lower, but honest. The out-of-sample number is the better guide to how it will perform with real money.`,
`An honest 0.9 beats a fake 4.2. We trade the honest one.`]};
// 27 Markets
TALK[27]={d:[
`Before we trade real money, let me give you a tour of how the market actually works. Quants who don't understand the plumbing get hurt.`,
`A company sells shares, people buy them. Isn't it that simple?`,
`There are two stages. The first time a company sells new shares to the public is called an IPO, an Initial Public Offering. The company receives that money, and this is the primary market. After that, investors buy and sell those shares among themselves on the stock exchange. That's the secondary market, and the company receives nothing from those trades.`,
`And who are the players in the market?`,
`Retail investors, ordinary people trading their own savings. Institutional investors: large organisations like pension funds, mutual funds and insurance companies. And market makers, firms that constantly offer both a buying and a selling price so others can always trade. That's what I used to do.`],
s:[
`Here's the flow. Company → IPO → investors: that's the primary market, where money goes to the company. Then investors ↔ exchange ↔ investors: that's the secondary market, where money just changes hands between investors.`,
`The main asset classes, the broad types of things we could invest in: equities (company shares), bonds (loans to companies or governments that pay interest), commodities (gold, oil, wheat) and derivatives (contracts whose value depends on another asset).`,
`We start with equities, since we understand them best, and add derivatives later for protection.`]};
// 28 Order book
TALK[28]={d:[
`Let's buy ₹2 crore of PAHD in one go with a market order, an order to buy immediately at whatever price is available. The screen shows ₹96.`,
`Stop! Look at the order book first. That's the list of everyone currently waiting to buy or sell, and at what prices.`,
`The best bid (the highest price anyone will pay right now) is ₹95.90. The best ask (the lowest price anyone will sell at) is ₹96.10. The 20-paise gap between them is the bid-ask spread. And only 5,000 shares are offered at ₹96.10, while your order is for about 2 lakh shares.`,
`So after those 5,000 shares are bought, our order would keep buying at higher and higher prices?`,
`Exactly. How many shares are available at each price level is called market depth. When the book is thin, a big order pushes the price up against you. A stock where you can trade large amounts without moving the price much is called liquid.`],
s:[
`The order book: buyers' bids in green on the left, sellers' asks in red on the right. The best prices are in the middle, nearest each other.`,
`Our big order "walks up" the asks, taking the cheapest shares first, then more expensive ones. Our average purchase price comes out around ₹96.80, about 0.8% above the mid-price of ₹96. That extra cost is called market impact.`,
`A better approach: split the order into small pieces spread across the day, or use limit orders, which only buy at a price we set or better.`,
`And for big positions, prefer liquid large-cap stocks. Market capitalisation is share price × number of shares, so a large-cap stock is a big company. Those usually have deep order books.`]};
// 29 Returns
TALK[29]={d:[
`SUMA costs ₹412 and NDRA costs ₹2,450. So NDRA must be the better stock.`,
`The price level tells you nothing about whether a stock is good. A ₹10 stock can double, and a ₹2,000 stock can halve. What matters is how much your money grows.`,
`That's why we compare returns: the percentage change in price. There are two common ways to calculate them. The simple (arithmetic) return is (new − old) ÷ old. The log return is ln(new ÷ old).`,
`Here's something that confuses me. A stock goes 100 → 150 → 100. The returns are +50% and then −33%. Their average is +8.5%, but I'm right back where I started?!`],
s:[
`Here's a price series over one year, a wandering line. A sequence of values recorded over time like this is called a time series.`,
`Here are the daily returns from the same data: they look like noise scattered around zero. Returns, not prices, are what we model statistically, because they're comparable across stocks and over time.`,
`Now with log returns: ln(150/100) = +0.405 and ln(100/150) = −0.405. They add up to exactly 0, which matches the round trip back to 100. Log returns can simply be added across days, which simple returns can't.`,
`So simple returns for combining stocks in a portfolio over one period, and log returns for adding up over time. Got it.`]};
// 30 Fat tails
TALK[30]={d:[null,
`Once in a billion days… and it happened in only our second year?`,
`I've lived through several days like that. Markets don't read statistics textbooks.`,
`The normal curve badly underestimates extreme days. Real returns have heavy tails, also called fat tails: very large gains and losses happen far more often than the normal distribution predicts. A model that assumes normality will call real crashes "impossible".`],
s:[
`Here's a histogram of 1,500 real daily returns, with a normal curve of the same mean and standard deviation drawn on top for comparison.`,
`Zoom into the tails, the far left and far right. There are many days beyond 4 standard deviations. The normal curve says there should be almost none, maybe one in tens of thousands of days.`,
`Volatility, the standard deviation of returns: daily σ = 1.1%. To convert to a yearly figure, multiply by the square root of the number of trading days: 1.1% × √252 ≈ 1.1% × 15.9 ≈ 17% a year. This is called annualised volatility.`,
`So we plan for fat tails: regular stress tests (asking "what if the market falls 10% tomorrow?"), strict limits on position sizes, and no event is ever treated as "impossible".`]};
// 31 Diversification
TALK[31]={d:[null,
`Hi all, I'm Sneha and I handle risk. First look at our holdings: 70% of our money is in a single IT stock. That's a lot of eggs in one basket. 🥚`,
`But that stock has the best expected return of anything we've looked at!`,
`Combine it with assets that don't move in lockstep with it, ones with low correlation. The return of the mix is just the average of the returns, but the risk of the mix can fall by much more than the average. That's diversification.`,
`A simple example: two assets, the first with σ₁ = 20% risk and the second with σ₂ = 10%. We put half our money in each. How risky the mix is depends on their correlation ρ.`],
s:[
`The portfolio's return is simply the weighted average of the returns: 0.5 × 12% + 0.5 × 6% = 9%. Correlation has no effect on the return.`,
`Risk is different. Portfolio variance: σp² = w₁²σ₁² + w₂²σ₂² + 2·w₁·w₂·ρ·σ₁·σ₂, where w₁ and w₂ are the weights (here 0.5 each). The last term is where correlation comes in. The lower ρ is, the smaller the total risk.`,
`Plug in the numbers. With ρ = +1 (moving perfectly together) the risk is 15%, just the average, so no benefit. With ρ = 0 (unrelated) it's 11.2%. With ρ = −1 (perfectly opposite) it's only 5%. Same 9% return, much less risk.`,
`New rules: no single stock above 10% of the fund, and spread our money across different sectors.`]};
// 32 Efficient frontier
TALK[32]={d:[
`We have 5 stocks and their correlation matrix. How much of our money should go into each one?`,
`Harry Markowitz answered this in 1952, and it won him a Nobel Prize. For every possible level of risk, find the mix of stocks with the highest expected return. This is called mean-variance optimisation.`,
`I tried 3,000 random mixes of weights and plotted each one's risk against its return. The dots form a cloud shaped like a bullet.`,
`Only the upper edge of that cloud is worth holding. Any portfolio inside the cloud is beaten by one on the edge with the same risk but more return.`],
s:[
`3,000 random portfolios. Each dot is one set of weights: its position across is its risk (standard deviation) and its height is its expected return.`,
`The upper-left boundary of the cloud is the efficient frontier: the best possible return for each level of risk. The leftmost tip is the minimum-variance portfolio, the least risky mix we can build from these 5 stocks.`,
`Moving up along the frontier, you only get more return by accepting more risk. That trade-off between risk and return is unavoidable. Anything below the frontier is simply inefficient.`,
`We'll pick the point on the frontier that matches how much risk our investors are comfortable with: about 12% volatility a year.`]};
// 33 Systematic vs idiosyncratic
TALK[33]={d:[
`An investor asked me today: "Why should a risky stock earn more than a fixed deposit at the bank?"`,
`Because people demand extra reward for taking on risk. Nobody would accept an uncertain return if a safe one paid the same. That extra expected return above the safe rate is called the risk premium.`,
`But TRKX is extremely risky, and last year it earned less than the Nifty index. Where was its premium?`,
`Not all risk gets rewarded. Risk that belongs to one company, like a failed product or a CEO resigning, is idiosyncratic risk. You can get rid of it for free by holding many stocks. Risk that hits the whole market, like interest rates or a recession, is systematic risk and can't be diversified away. Only systematic risk earns a premium.`],
s:[
`Here's what happens to portfolio risk as we add randomly chosen stocks: it drops quickly at first, then levels off.`,
`The level it flattens out at, about 15%, is systematic, market-wide risk. Everything above that floor is idiosyncratic risk, which disappears as you diversify.`,
`Markets only pay you for carrying the floor. Holding risk you could have diversified away earns nothing extra; it's risk without reward.`,
`That's a great answer for our investor. 🙌`]};
// 34 CAPM
TALK[34]={d:[
`We returned 16% last year and the market returned 12%. Are we geniuses?`,
`It depends on how much market risk we took. Beta (β) measures how strongly our returns move with the market: β = 1.5 means we tend to move 1.5% for each 1% the market moves. If our beta is 1.5, then 16% is actually not impressive.`,
`The Capital Asset Pricing Model, CAPM, says what return a portfolio deserves for its market risk: expected return = risk-free rate + β × (market return − risk-free rate). The bracket is the market risk premium.`,
`And we get β by regressing our returns on the market's returns. It's the slope of the line, just like in Checkpoint 22!`],
s:[
`Regress our monthly excess returns (our return minus the risk-free rate) on the market's excess returns. The slope comes out at β ≈ 1.5.`,
`The Security Market Line: CAPM's prediction drawn as a line, where expected return rises in a straight line as β increases. With a risk-free rate of 6% and the market at 12%, β = 1.5 should earn 6% + 1.5 × (12% − 6%) = 15%.`,
`We earned 16%, so we sit 1% above the line. That 1% is our alpha (α): the part of our return that market exposure doesn't explain. It's a measure of genuine skill.`,
`1% alpha. Modest, but real. We'll take it.`]};
// 35 Derivatives
TALK[35]={d:[
`The government budget is announced next month. If the market drops 10%, we lose about ₹8 crore. Is there a way to insure against that?`,
`Yes: derivatives. These are contracts whose value comes from the price of something else, the underlying asset, here the Nifty index.`,
`Two main types. A futures contract locks in a price today for a trade on a future date, and both sides MUST go through with it, win or lose. An option gives the buyer the RIGHT, but not the obligation, to buy (a call) or sell (a put) at a fixed price, the strike K, before a set date. The buyer pays the seller an upfront fee called the premium.`,
`So which one works as our insurance?`],
s:[
`Long call payoff (we bought a call): if the price at expiry is below the strike K, the option is worthless and we lose only the premium. Above K, it gains ₹1 for every ₹1 the price rises. Profit = max(S − K, 0) − premium, where S is the price at expiry.`,
`Long put payoff (we bought a put): it gains value as the price falls below the strike K. Payoff = max(K − S, 0). It pays out exactly when the market falls, which is what insurance should do.`,
`Stock + put together make a protective put. If the market crashes, the put's gains offset the stock's losses below K, so our loss is capped. If the market rises, we keep all the upside, minus the premium we paid.`,
`Decision: buy the puts. It's cheap insurance for budget week. 🛡️`]};
// 36 Black-Scholes
TALK[36]={d:[
`Puts with a strike of 95 cost ₹2, but puts with a strike of 105 cost ₹8. And last month the same puts were cheaper. Why?`,
`Comparing the strike with the current price is called moneyness. With the price at 100, a put with strike 105 is already "in the money": you could sell at 105 something worth 100, so it has ₹5 of built-in value. The strike-95 put is "out of the money" and only pays if the price falls more than 5%.`,
`And prices rose since last month because volatility rose. More uncertainty means a bigger chance of a large move, and a large move is exactly when an option pays out. So options get more expensive when volatility goes up.`,
`The Black-Scholes formula combines all of this. It prices an option from five inputs: the current price S, the strike K, the time until expiry, the interest rate, and the volatility σ.`],
s:[
`With the price (spot) at 100: a call with strike K = 90 is in the money (ITM), since it already has ₹10 of value. K = 100 is at the money (ATM). K = 110 is out of the money (OTM) and only pays if the price climbs above 110.`,
`The chart shows the Black-Scholes call price as volatility increases: it rises steadily. The same is true for puts. Higher uncertainty makes every option more valuable.`,
`Where options are used: hedging (like our protective puts), earning income (covered calls, where you sell calls on stocks you own), and trading volatility itself, by buying options when you expect bigger moves.`,
`Summit Capital is complete. We've covered statistics, markets, portfolios, asset pricing and derivatives. From trekking to trading! 🏔️`]};
// Apply to the checkpoints
TALK.forEach((t,i)=>{const c=L[i];if(!c||!t)return;["d","s"].forEach(k=>(t[k]||[]).forEach((x,j)=>{if(x&&c[k][j])c[k][j][1]=x}))});
