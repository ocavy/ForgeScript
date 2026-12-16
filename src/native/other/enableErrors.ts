/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$enableErrors",
    version: "2.9.0",
    description: "Enables errors to be sent to channels",
    unwrap: false,
    execute(ctx) {
        ctx.runtime.redirectErrorsToConsole = false
        return this.success()
    },
})