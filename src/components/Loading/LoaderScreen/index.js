import React, { useEffect, useState } from "react";
import { Image, View, useWindowDimensions } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { styles } from "../../../style/LoaderScreenStyle";

export default function LoadingScreen({ onFinish }) {
    const { width, height } = useWindowDimensions();
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        if (loaded) {
            SplashScreen.hide();
        }
        const timer = setTimeout(() => {
            if (!loaded) {
                SplashScreen.hide();
            }
            onFinish();
        }, loaded ? 1100 : 2500);
        return () => clearTimeout(timer);
    }, [loaded, onFinish]);

    return (
        <View style={styles.frame}>
            <Image
                accessible={false}
                fadeDuration={0}
                resizeMode="contain"
                onLoad={() => setLoaded(true)}
                onError={() => {
                    SplashScreen.hide();
                    onFinish();
                }}
                source={{ uri: 'splashscreen_logo' }}
                style={[styles.image, { width: width * 0.94, height: height * 0.82 }]}
            />
        </View>
    );
}
