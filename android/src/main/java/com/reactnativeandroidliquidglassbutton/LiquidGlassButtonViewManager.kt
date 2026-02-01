package com.reactnativeandroidliquidglassbutton

import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext

class LiquidGlassButtonViewManager : SimpleViewManager<LiquidGlassButtonView>() {
    override fun getName() = "LiquidGlassButtonView"

    override fun createViewInstance(reactContext: ThemedReactContext): LiquidGlassButtonView {
        return LiquidGlassButtonView(reactContext)
    }

    @com.facebook.react.uimanager.annotations.ReactProp(name = "refraction")
    fun setRefraction(view: LiquidGlassButtonView, refraction: Float) {
        view.refraction = refraction
    }

    @com.facebook.react.uimanager.annotations.ReactProp(name = "magnification")
    fun setMagnification(view: LiquidGlassButtonView, magnification: Float) {
        view.magnification = magnification
    }

    @com.facebook.react.uimanager.annotations.ReactProp(name = "offsetX")
    fun setOffsetX(view: LiquidGlassButtonView, offsetX: Float) {
        view.offsetX = offsetX
    }

    @com.facebook.react.uimanager.annotations.ReactProp(name = "offsetY")
    fun setOffsetY(view: LiquidGlassButtonView, offsetY: Float) {
        view.offsetY = offsetY
    }
}
