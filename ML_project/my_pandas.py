import pandas as pd

df = pd.read_csv("student.csv")
print(df.info())
data = {
    "name":["john","hafez","ali"],
    "ages" : [22,18,35],
    "citys" : ["new york","tehran","karachi"],


}
#print(type(data))

#make dataframe actual data before multiplication
#df = pd.DataFrame(data)
#print(df)
#df.loc[df["ages"]>18,"status"] = "adult"
#df.loc[df["ages"]<=18,"status"] = "child"
#df.to_csv("result.csv",index=False)
#df_filtered = df[df["ages"]>20]
#print(df_filtered)
#print(df.loc[:,"name"])



#yh series hai only dimension data
#print(df["citys"])
#print(df["citys"][0])

#print(df.info())
#print(df.shape)
#print(df[df])


import pandas as pd
df=pd.read_csv("student.csv")
print(df)
print(df["remarks"].dropna())
#print(df.info())
#total_null_values = df.isna().sum()
#df_null_values = df["age"].isna().sum()
#print(total_null_values)
#print(df_null_values)
)