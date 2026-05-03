import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Bmr() {
  const [gender, setGender] = useState<string>("male");
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [bmr, setBmr] = useState<number>(0);

  function calculateBmr() {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);

    if (isNaN(w) || isNaN(h) || isNaN(a)) {
      setBmr(0);
      return;
    }

    let calculatedBmr = 0;
    if (gender === "male") {
      calculatedBmr = 88.362 + (13.397 * w) + (4.799 * h) - (5.677 * a);
    } else {
      calculatedBmr = 447.593 + (9.247 * w) + (3.098 * h) - (4.330 * a);
    }
    setBmr(calculatedBmr);
  }


  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerBmr}>
        <Image
          source={require("@/assets/images/excercise.jpg")}
          style={styles.imglogo}
        />
        <Text style={styles.headerTitle}>BMR Calculator</Text>
        <Text style={styles.headerSubTitle}>อัตราการเผาผลาญพลังงานพื้นฐานที่ร่างกายต้องการ</Text>
      </View>

      <View style={styles.genderBox}>
        <Text style={styles.genderTitle}>เพศ (Gender)</Text>
        <View style={styles.genderSelect}>
          <TouchableOpacity
            style={[
              styles.genderSelectItem,
              gender == "male" ? styles.genderSelectItemActiveMale : {}
            ]}
            onPress={() => setGender("male")}>
            <Image
              source={require("@/assets/images/male.png")}
              style={styles.imgGender}
            />
            <Text style={styles.genderSelectItemText}>ชาย</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.genderSelectItem,
              gender == "female" ? styles.genderSelectItemActiveFemale : {}
            ]}
            onPress={() => setGender("female")}>
            <Image
              source={require("@/assets/images/female.png")}
              style={styles.imgGender}
            />
            <Text style={styles.genderSelectItemText}>หญิง</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.whBox}>
        <View style={styles.whBoxInput}>
          <Text style={styles.whTitle}>น้ำหนัก (kg)</Text>
          <TextInput style={styles.whInput} placeholder='เช่น 60' inputMode='decimal' onChange={(e)=>setWeight(e.nativeEvent.text)} />
        </View>
        <View style={styles.whBoxInput}>
          <Text style={styles.whTitle}>ส่วนสูง (cm)</Text>
          <TextInput style={styles.whInput} placeholder='เช่น 170' inputMode='decimal' onChange={(e)=>setHeight(e.nativeEvent.text)} />
        </View>
      </View>

      <View style={styles.ageBox}>
        <Text style={styles.ageTitle}>อายุ (ปี)</Text>
        <TextInput style={styles.ageInput} placeholder='เช่น 25' inputMode='numeric' onChange={(e)=>setAge(e.nativeEvent.text)} />
      </View>

      <TouchableOpacity style={styles.calcBtn} onPress={calculateBmr}>
        <Text style={styles.calcBtnText}>คำนวณ BMR</Text>
      </TouchableOpacity>

      <View style={styles.resultBox}>
        <Text style={styles.resultTitle}>BMR ของคุณคือ</Text>
        <Text style={styles.resultValue}>{bmr > 0 ? bmr.toFixed(2) : "0"}</Text>
        <Text style={styles.resultUnit}>แคลอรี่ / วัน</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#efefef",
  },
  headerBmr: {
    height: 200,
  },
  imglogo: {
    width: "100%",
    height: "100%",
  },
  headerTitle: {
    fontFamily: "Kanit_700Bold",
    position: "absolute",
    bottom: 50,
    left: 20,
    fontSize: 32,
    color: "#ffffff",
  },
  headerSubTitle: {
    fontFamily: "Kanit_400Regular",
    position: "absolute",
    bottom: 20,
    left: 20,
    fontSize: 16,
    color: "#ffffff",
  },
  genderBox: {
    marginVertical: 20,
    marginHorizontal: 25,
  },
  genderTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
    color: "#333333",
  },
  genderSelect: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
    gap: 15,
  },
  genderSelectItem: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#cccccc",
    borderRadius: 10,
    padding: 15,
    width: "50%",
  },
  genderSelectItemActiveMale: {
    borderColor: "#69b4ff",
    borderWidth: 3,
    backgroundColor: "#69b4ff22",
  },
  genderSelectItemActiveFemale: {
    borderColor: "#ff69b4",
    borderWidth: 3,
    backgroundColor: "#ff69b422",
  },
  imgGender: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  genderSelectItemText: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "#333333",
  },
  whBox: {
    marginHorizontal: 25,
    gap: 10,
    flexDirection: "row",
    justifyContent: "center",
  },
  whBoxInput: {
    width: "50%",
  },
  whTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
    color: "#333333",
  },
  whInput: {
    fontFamily: "Kanit_400Regular",
    height: 50,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    padding: 10,
    marginTop: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 2,
  },
  ageBox: {
    marginHorizontal: 25,
    marginTop: 10,
  },
  ageTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
    color: "#333333",
  },
  ageInput: {
    fontFamily: "Kanit_400Regular",
    height: 50,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    padding: 10,
    marginTop: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 2,
  },
  calcBtn: {
    marginHorizontal: 25,
    marginTop: 20,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#ff69b4",
  },
  calcBtnText: {
    fontFamily: "Kanit_700Bold",
    fontSize: 18,
    color: "#ffffff",
    textAlign: "center",
    lineHeight: 50,
  },
  resultBox: {
    marginHorizontal: 25,
    marginTop: 30,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 2,
  },
  resultTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 18,
    color: "#333333",
  },
  resultValue: {
    fontFamily: "Kanit_700Bold",
    fontSize: 42,
    color: "#ff69b4",
    marginVertical: 10,
  },
  resultUnit: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "#333333",
  },
})