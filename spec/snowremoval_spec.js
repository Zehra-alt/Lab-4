//spec/snowremoval_spec.js
import { snowremoval } from "../src/snowremoval.js";
import {Text} from "react-native";
describe("testing for proper snow removal equipment", 
function(){
    it("test for a shovel", function(){
        expect("shovel").toBe(snowremoval(3));
    });
    it("test for gas snow blower", function(){
         expect("gas snow blower").toBe(snowremoval(20));
    }
    )
});