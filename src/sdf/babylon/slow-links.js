// A shader still linking after Babylon's 120 s wait is no error: ANGLE links the SDF's long programs one at a time, so
// several views can queue past it. The wait goes on until the link ends; a real compile error is reported as before.
import { Effect } from '@babylonjs/core/Materials/effect'
import { _RetryWithInterval } from '@babylonjs/core/Misc/timingTools'

Effect.prototype._checkIsReady = function (previousPipelineContext) {
  _RetryWithInterval(
    () => this._isReadyInternal() || this._isDisposed,
    () => {},
    (e, timedOut) => (timedOut ? this._checkIsReady(previousPipelineContext) : this._processCompilationErrors(e, previousPipelineContext)),
    16,
    120000,
    true,
  )
}
