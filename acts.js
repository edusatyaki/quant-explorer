/* Activities (right panel) and extra definitions (chat), one entry per checkpoint, same order as L.
   Activity types:
   multi : select every correct option, then Check
   match : click a left item, then its partner on the right
   tf    : 50-50, each row has two choices [prompt, A, B, correctIndex]
   pick  : click the correct column of a chart, round by round [question, barIndex]  */
const ACTS=[
/*1*/ {t:"match",q:"Match each column to its data type",pairs:[["Exchange name (NSE, BSE)","Categorical"],["Bond rating (AAA, AA, A)","Ordinal"],["Temperature in °C","Interval"],["Trading volume (shares)","Ratio"]]},
/*2*/ {t:"pick",q:"Trades per day over 23 days",chart:{x:["0","1","2","3","4","5"],y:[2,5,9,4,2,1],xl:"Trades in a day",yl:"Number of days",fmt:"int"},rounds:[["Click the mode: the most common number of trades",2],["Click the largest value seen, which sets the top of the range",5],["Click the smallest value seen",0]]},
/*3*/ {t:"tf",q:"50-50: pick one in each row",items:[["Std dev is in the same units as the data","True","False",0],["Range uses every data point","True","False",1],["Which is easier to read for returns?","Std dev (%)","Variance (%²)",0],["Adding ₹10 to every value changes the std dev","True","False",1],["Doubling every value multiplies the std dev by","2","4",0]]},
/*4*/ {t:"multi",q:"Q1 = ₹400, Q3 = ₹420. Select every price that the 1.5 × IQR rule flags as an outlier.",opts:[["₹365",1],["₹372",0],["₹412",0],["₹448",0],["₹455",1],["₹4,120",1]],hint:"IQR = 20, so the fences are 400 − 30 = ₹370 and 420 + 30 = ₹450."},
/*5*/ {t:"match",q:"Match each quantity to the values it can take",pairs:[["Up-days in a 5-day week","0, 1, 2, 3, 4 or 5"],["A coin flip coded 1/0","Only 0 or 1"],["Tomorrow's return","Any value in a range"],["Yesterday's closing price","Already known, not random"]]},
/*6*/ {t:"tf",q:"50-50: pick one in each row",items:[["P(A) = 1.2 is","Possible","Impossible",1],["If P(A) = 0.3, then P(not A) is","0.7","0.3",0],["'Up' and 'down' on the same day are","Mutually exclusive","Independent",0],["P(S), the whole sample space, equals","1","0.5",0],["The addition rule subtracts","P(A ∩ B)","P(A) · P(B)",0]]},
/*7*/ {t:"pick",q:"Probability that SUMA closes up",chart:{x:["Given Nifty up","Given Nifty down","Any day"],y:[.75,.25,.55],yl:"Probability",fmt:"2"},rounds:[["Click P(SUMA up | Nifty down)",1],["Click the unconditional probability P(SUMA up)",2],["Click the conditional probability that is highest",0]]},
/*8*/ {t:"match",q:"Match each Bayes ingredient to its value in the crash example",pairs:[["Prior","P(crash) = 2%"],["Likelihood","P(signal | crash) = 90%"],["False-alarm rate","P(signal | no crash) = 10%"],["Posterior","P(crash | signal) ≈ 16%"]]},
/*9*/ {t:"multi",q:"Select every DISCRETE random variable",opts:[["Number of trades tomorrow",1],["Tomorrow's return",0],["Defaults in a loan portfolio",1],["Time until the next trade",0],["Up-days in a month",1],["Exact price of gold at noon",0]],hint:"Discrete = you can count the values (0, 1, 2…)."},
/*10*/ {t:"pick",q:"CDF of trades per day: F(x) = P(X ≤ x)",chart:{x:["0","1","2","3","4","5","6"],y:[.05,.2,.45,.7,.87,.96,1],xl:"Trades x",yl:"F(x)",fmt:"2"},rounds:[["Click F(2) = P(X ≤ 2)",2],["Click the first x that covers at least 87% of days",4],["Click where the CDF reaches 1",6]]},
/*11*/ {t:"tf",q:"50-50: pick one in each row",items:[["Bet: 50% win ₹10, 50% lose ₹6. E[X] =","+₹2","+₹4",0],["If E[X] = 5, then E[2X + 3] =","13","10",0],["If Var(X) = 4, then Var(2X) =","16","8",0],["A positive E[X] means you can't lose money","True","False",1]]},
/*12*/ {t:"pick",q:"Binomial(10, 0.5): wins out of 10 trades",chart:{x:["0","1","2","3","4","5","6","7","8","9","10"],y:binom(10,.5),xl:"Wins",yl:"Probability",fmt:"none"},rounds:[["Click the most likely number of wins",5],["Click the outcome 'every trade wins'",10],["Click 'exactly 3 wins'",3]]},
/*13*/ {t:"match",q:"Match each normal-curve fact to its number",pairs:[["Share within ±1σ","68%"],["Share within ±2σ","95%"],["Share within ±3σ","99.7%"],["Mean of Uniform(0, 10)","5"]]},
/*14*/ {t:"multi",q:"μ = 0, σ = 1.5%. Select every move with |z| > 2.",opts:[["+3.3%",1],["−2.5%",0],["−3.6%",1],["+1.2%",0],["+4.5%",1],["−2.9%",0]],hint:"|z| > 2 means a move bigger than 2 × 1.5% = 3%."},
/*15*/ {t:"tf",q:"50-50: pick one in each row",items:[["A long left tail means skewness is","Negative","Positive",0],["Mean below median suggests","Negative skew","Positive skew",0],["Kurtosis of a normal distribution","3","0",0],["Lottery-ticket payoffs are","Positively skewed","Negatively skewed",0],["Fat tails mean kurtosis is","Above 3","Below 3",0]]},
/*16*/ {t:"match",q:"Match each sampling method to its example",pairs:[["Survivorship bias","Only firms still listed today"],["Selection on outcome","Picking this year's top 50 gainers"],["Convenience sample","Using stocks we already own"],["Simple random sample","Every stock has an equal chance"]]},
/*17*/ {t:"pick",q:"Typical error of an estimated 50% win rate",chart:{x:["10 trades","100","1,000","10,000"],y:[15.8,5,1.6,.5],yl:"Typical error (± % points)",fmt:"1"},rounds:[["Click the sample size with the biggest error",0],["Click the size where the error is about 1.6%",2],["Click the most reliable estimate",3]]},
/*18*/ {t:"multi",q:"Select every TRUE statement about the Central Limit Theorem",opts:[["Sample means are roughly normal for large n",1],["The parent distribution must be normal",0],["The spread of the mean shrinks like σ/√n",1],["It works for skewed parents with enough n",1],["Individual returns become normal",0],["It needs a finite variance",1]]},
/*19*/ {t:"match",q:"Match each estimator property to its meaning",pairs:[["Biased","Centred away from the truth"],["Unbiased","Right on average"],["Consistent","Reaches the truth as n grows"],["Efficient","Smallest variance among unbiased"]]},
/*20*/ {t:"tf",q:"50-50: pick one in each row",items:[["Same data: which interval is wider?","95% CI","90% CI",0],["To halve the margin of error, n must be","× 4","× 2",0],["z for 95% confidence","1.96","2.58",0],["A bigger σ makes the interval","Wider","Narrower",0],["'95%' describes","The method's hit rate","This interval's chance",0]]},
/*21*/ {t:"pick",q:"Correlations between pairs of stocks",chart:{x:["TRKX–NDRA","SUMA–GOLD","SUMA–PAHD","NDRA–GOLD","TRKX–PAHD"],y:[.8,-.2,.6,-.15,.2],yl:"Correlation ρ",fmt:"2"},rounds:[["Click the strongest positive correlation",0],["Click the pair that hedges best (most negative)",1],["Click the weakest relationship (closest to 0)",3]]},
/*22*/ {t:"match",q:"Match each part of ŷ = α + βx + ε",pairs:[["α (intercept)","ŷ when x = 0"],["β (slope)","Change in ŷ per unit of x"],["ε (error)","What the line can't explain"],["ŷ","Fitted value on the line"]]},
/*23*/ {t:"multi",q:"Select every TRUE statement",opts:[["R² = 0.62 → 62% of variance explained",1],["R² can be negative in simple OLS with an intercept",0],["In simple regression, R² = ρ²",1],["Residual = actual − fitted",1],["A high R² proves x causes y",0]]},
/*24*/ {t:"match",q:"Match each residual pattern to its diagnosis",pairs:[["Funnel shape","Heteroscedasticity"],["Today's residual tracks yesterday's","Autocorrelation"],["Curved U-shaped pattern","Non-linearity"],["Even band around zero","Assumptions look fine"]]},
/*25*/ {t:"pick",q:"Marginal distribution of TRKX (column sums of the joint table)",chart:{x:["TRKX Down","TRKX Flat","TRKX Up"],y:[.25,.32,.43],yl:"Probability",fmt:"2"},rounds:[["Click the most likely TRKX state",2],["Click P(TRKX Down) = 0.25",0],["Click the state with probability 0.32",1]]},
/*26*/ {t:"tf",q:"50-50: pick one in each row",items:[["Diagonal of a correlation matrix","All 1s","Variances",0],["ρ(A, B) compared with ρ(B, A)","Equal","Different",0],["Unique correlations among 4 assets","6","16",0],["Diagonal of a covariance matrix","Variances","All 1s",0],["Negative correlations help with","Diversification","Leverage",0]]},
/*27*/ {t:"multi",q:"Select every case of look-ahead bias",opts:[["Using today's close to trade at today's open",1],["Testing 2015 with the 2024 index members",1],["Using yesterday's close to trade today",0],["Using GDP figures revised months later",1],["Training on 2015–21, testing on 2022–24",0]]},
/*28*/ {t:"match",q:"Match each item to its place in the market",pairs:[["IPO","Primary market"],["Buying SUMA on the exchange","Secondary market"],["Pension fund","Institutional investor"],["Quotes a bid and ask all day","Market maker"]]},
/*29*/ {t:"tf",q:"50-50: best bid ₹95.90, best ask ₹96.10",items:[["The spread is","₹0.20","₹0.10",0],["The mid price is","₹96.00","₹96.10",0],["A market buy order pays the","Ask","Bid",0],["Large caps usually have","Tighter spreads","Wider spreads",0],["10 crore shares at ₹96: market cap","₹960 Cr","₹96 Cr",0]]},
/*30*/ {t:"multi",q:"Price goes ₹100 → ₹110 → ₹99. Select every TRUE statement.",opts:[["Day 1 arithmetic return = +10%",1],["Day 2 arithmetic return = −10%",1],["Total return over two days = −1%",1],["Average of the daily returns equals the total return",0],["The two log returns add up to ln(0.99)",1]]},
/*31*/ {t:"match",q:"Match each fact about real returns",pairs:[["Daily σ = 1%","Annual σ ≈ 16%"],["Excess kurtosis > 0","Fat tails"],["Calm runs, then stormy runs","Volatility clustering"],["Crashes sharper than rallies","Negative skew"]]},
/*32*/ {t:"pick",q:"Risk of a 50/50 portfolio (σ₁ = 20%, σ₂ = 10%)",chart:{x:["ρ = +1","ρ = +0.5","ρ = 0","ρ = −0.5","ρ = −1"],y:[15,13.2,11.2,8.7,5],yl:"Portfolio σ (%)",fmt:"1"},rounds:[["Click the case with no diversification benefit",0],["Click the lowest-risk case",4],["Click uncorrelated assets",2]]},
/*33*/ {t:"multi",q:"Select every TRUE statement about the efficient frontier",opts:[["Portfolios below it are dominated",1],["Its left tip is the minimum-variance portfolio",1],["Moving up it means taking more risk",1],["It uses expected returns only, not covariances",0],["Lower correlations push it to the left",1]]},
/*34*/ {t:"tf",q:"50-50: systematic or idiosyncratic?",items:[["The CEO resigns and the stock drops","Idiosyncratic","Systematic",0],["RBI hikes rates and all stocks fall","Systematic","Idiosyncratic",0],["Which risk earns a premium?","Systematic","Idiosyncratic",0],["E[R] = 11%, r_f = 6%. Risk premium","5%","17%",0],["Holding 30 random stocks removes most","Specific risk","Market risk",0]]},
/*35*/ {t:"pick",q:"Betas measured against Nifty",chart:{x:["GOLD","SUMA","Nifty","TRKX","NDRA"],y:[-.1,.9,1,1.4,1.6],yl:"Beta β",fmt:"1"},rounds:[["Click the most aggressive asset (highest β)",4],["Click the asset that could hedge a market fall",0],["Click the market itself (β = 1)",2]]},
/*36*/ {t:"match",q:"Match each derivative term to its meaning",pairs:[["Right to buy at strike K","Call option"],["Right to sell at strike K","Put option"],["Obligation to trade at a fixed future price","Future"],["Price paid for an option","Premium"]]},
/*37*/ {t:"multi",q:"Spot = ₹100. Select every option that is IN-the-money.",opts:[["Call, K = 90",1],["Call, K = 110",0],["Put, K = 110",1],["Put, K = 90",0],["Call, K = 100",0],["Put, K = 105",1]],hint:"A call is ITM when S > K. A put is ITM when S < K. K = 100 is at-the-money."}
];

/* Extra definitions, attached to build-step messages in the chat */
const XD=[
/*1*/ [["Discrete data","countable values: 0, 1, 2…"],["Continuous data","any value in a range"],["Parameter","a number describing the population (μ, σ)"],["Statistic","a number computed from a sample (x̄, s)"]],
/*2*/ [["Outlier","a value far from the rest"],["Skewed data","one tail longer than the other"],["Robust","barely affected by outliers"]],
/*3*/ [["Deviation","xᵢ − x̄, distance from the mean"],["Volatility","std dev of returns"],["Bessel's correction","divide by n − 1 for a sample"]],
/*4*/ [["Box plot","box Q1–Q3, line at the median, whiskers, dots for outliers"],["Whisker","line to the furthest point inside the fences"],["Five-number summary","min, Q1, median, Q3, max"]],
/*5*/ [["Realisation","the actual value a random variable took"],["Deterministic","no randomness, value known in advance"]],
/*6*/ [["Complement Aᶜ","everything not in A"],["Union A ∪ B","A or B (or both)"],["Intersection A ∩ B","A and B together"],["Mutually exclusive","can't happen together"]],
/*7*/ [["Contingency table","counts for every combination of two variables"],["Multiplication rule","P(A ∩ B) = P(B)·P(A|B)"]],
/*8*/ [["Likelihood","P(evidence | hypothesis)"],["Base-rate neglect","ignoring how rare the event is"],["Law of total probability","P(E) = Σ P(E|Hᵢ)P(Hᵢ)"]],
/*9*/ [["Support","the set of values X can take"],["Density","probability per unit of x; area gives probability"]],
/*10*/ [["Quantile","x where F(x) = p"],["Value at Risk (VaR)","loss exceeded only p% of the time"],["Survival function","P(X > x) = 1 − F(x)"]],
/*11*/ [["Weighted average","values multiplied by weights, then summed"],["Moment","E[Xᵏ]-type summary: mean, variance, skew, kurtosis"]],
/*12*/ [["Trial","one attempt with a yes/no outcome"],["iid","independent and identically distributed"],["C(n, k)","ways to choose k items from n"]],
/*13*/ [["Symmetric","left half mirrors the right half"],["68–95–99.7 rule","share within 1, 2, 3 σ of the mean"]],
/*14*/ [["Φ(z)","standard normal CDF, P(Z ≤ z)"],["Tail","the far ends of a distribution"]],
/*15*/ [["Leptokurtic","kurtosis > 3, fat tails"],["Platykurtic","kurtosis < 3, thin tails"],["Excess kurtosis","kurtosis − 3"]],
/*16*/ [["Sampling frame","the list you sample from"],["Survivorship bias","dead firms missing from the data"],["Selection bias","sample not representative of the population"]],
/*17*/ [["Convergence","getting closer and closer to a value"],["Gambler's fallacy","believing past results change independent odds"]],
/*18*/ [["Sampling distribution of x̄","how x̄ varies across samples"],["Finite variance","spread is a real number, not infinite"]],
/*19*/ [["Estimator","the formula, e.g. x̄"],["Estimate","the number it gives for your data"],["MSE","mean squared error = bias² + variance"]],
/*20*/ [["Confidence level","share of intervals that capture the truth"],["Critical value","z that cuts off the tails (1.96 for 95%)"],["t-distribution","used instead of z for small n with estimated σ"]],
/*21*/ [["Linear relationship","points scatter around a straight line"],["Spurious correlation","correlated by chance or a hidden third factor"]],
/*22*/ [["Dependent variable y","what you predict"],["Independent variable x","what you predict from"],["Fitted value ŷ","the line's prediction"]],
/*23*/ [["SST","total sum of squares Σ(y − ȳ)²"],["SSE","sum of squared residuals"],["SSR","explained sum of squares, SST − SSE"]],
/*24*/ [["Autocorrelation","errors correlated over time"],["Robust standard errors","SEs that stay valid under heteroscedasticity"],["Residual plot","residuals vs x or fitted values"]],
/*25*/ [["Marginalise","sum out the other variable"],["Joint probability","P(X = x and Y = y)"]],
/*26*/ [["Symmetric matrix","entry (i, j) equals entry (j, i)"],["Heatmap","matrix drawn as coloured cells"],["Positive semi-definite","no portfolio has negative variance"]],
/*27*/ [["Overfitting","model fits noise, fails on new data"],["Walk-forward test","train on the past, test the next period, roll forward"],["Holdout / lockbox","data you look at only once, at the end"]],
/*28*/ [["IPO","Initial Public Offering, first sale of shares"],["Retail investor","an individual investing their own money"],["Institutional investor","fund, insurer, bank or pension fund"],["Asset class","group of similar investments (equities, bonds…)"]],
/*29*/ [["Mid price","(bid + ask) / 2"],["Market order","trade now at the best available price"],["Limit order","trade only at your price or better"],["Market impact","price moves against you because of your own order"]],
/*30*/ [["Compounding","returns earn returns over time"],["Geometric mean","average growth rate across periods"],["Stationary","statistical behaviour stable over time"]],
/*31*/ [["Annualise","scale to a year: σ × √252"],["Volatility clustering","big moves follow big moves"],["Stress test","what-if loss under an extreme scenario"]],
/*32*/ [["Portfolio weight wᵢ","share of money in asset i"],["Diversification benefit","risk saved versus the weighted average σ"]],
/*33*/ [["Dominated portfolio","another has more return for the same risk"],["Minimum-variance portfolio","lowest-risk mix possible"],["Sharpe ratio","(E[R] − r_f) / σ, return per unit of risk"]],
/*34*/ [["Risk-free rate r_f","return on a safe asset like a T-bill"],["Market portfolio","all assets weighted by market value"],["Index fund","fund that tracks a market index"]],
/*35*/ [["Alpha α","return above what CAPM predicts"],["Excess return","return − risk-free rate"],["Security Market Line","CAPM expected return vs β"]],
/*36*/ [["Underlying","the asset a derivative depends on"],["Strike K","price fixed in the option"],["Expiry","date the contract ends"],["Hedging","taking a position to reduce risk"]],
/*37*/ [["Intrinsic value","value if exercised now"],["Time value","option price − intrinsic value"],["Put-call parity","C − P = S − Ke^(−rT)"],["Volatility smile","implied σ differs across strikes"]]
];

/* attach extra definitions to build steps without their own cards */
L.forEach((c,i)=>{const xd=XD[i]||[];if(!xd.length)return;const free=c.s.map((l,j)=>j).filter(j=>!(c.s[j][3]&&c.s[j][3].def)&&c.s[j][0]!=="sys");const slots=free.length?free:[c.s.length-1];
 xd.forEach((d,k)=>{const j=slots[k%slots.length],l=c.s[j];if(typeof l[2]!=="number")l[2]=l[2]&&typeof l[2]==="object"?l[2]:null;const ex=l[3]||(l[3]={});(ex.def||(ex.def=[])).push(d)})});
