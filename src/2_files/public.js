function SelectAll() {
    if ($("#chkAll").attr("checked") == true) {
        $("input[type=checkbox][name=chkItem]").attr('checked', true);
    }
    else {
        $("input[type=checkbox][name=chkItem]").attr('checked', false);
    }
}
function getSelectValue(url, mainTabs) {
    var chkvalue = "";
    var values = "";
    $("input[name=chkItem]:checked").each(function() {
        var isCheck = this.value + ",";
        values += isCheck;
    });

    if (values.length > 1) {
        if (confirm("您确认要删除所选的记录吗？")) {
            chkvalue = values.substring(0, values.length - 1);
            if (chkvalue != "") {
                showScreen();
                ExecAjax(chkvalue, mainTabs);
                if (mainTabs == "message") {
                    document.getElementById("BtnHidFrm").focus();
                }
            }
        }
    }
    else {
        alert("请选择您所要删除的记录！");
    }
}

function showScreen() {
    var myAlert = $("#alert");
    var mClose = $("#BtnHidFrm");
    $("#alert").css({ "display": "block", "position": "absolute", "top": "50%", "left": "50%", "marginTop": "-75px", "marginLeft": "-150px" });
    mybg = document.createElement("div");
    mybg.setAttribute("id", "mybg");
    mybg.style.background = "#000";
    mybg.style.width = "100%";
    mybg.style.height = "100%";
    mybg.style.position = "absolute";
    mybg.style.top = "0";
    mybg.style.left = "0";
    mybg.style.zIndex = "500";
    mybg.style.opacity = "0.3";
    mybg.style.filter = "Alpha(opacity=30)";
    document.body.appendChild(mybg);
    document.body.style.overflow = "hidden";
}

function hidScreen(url) {
    $("#alert").css("display", "none");
    $("#mybg").css("display", "none");
    var cls = document.getElementById("hidClsNo");
    if (cls != null) {
        var clsNo = cls.value;
        if (clsNo != null && clsNo != "") {
            url = url + "?cls_no=" + clsNo
        }
    }
    window.location.href = url;
}

//function hidScreen(url) {
//    $("#alert").css("display", "none");
//    $("#mybg").css("display", "none");
//    window.location.href = url;
//}

function hidScreenCourse(url) {
    $("#alert").css("display", "none");
    $("#mybg").css("display", "none");
    //    window.location.href = url;
    //    top.location.href=url;
}


function ExecAjax(chkVals, mainTabs) {
    $.ajax({
        type: "GET",
        url: "Delete",
        dataType: "html",
        data: "Ids=" + chkVals + "&MainName=" + mainTabs + "&Random=" + Math.random(),
        cache: "false",
        beforeSend: function(XMLHttpRequest) {
            //showScreen();
            $("#showMsg").html("<span><img src=\"/images/validate/processing.gif\" />正在处理数据...</span>");
        },
        success: function(msg) {
            //alert(msg);
        $("#showMsg").html("");
           alert("已删除")
           window.location.reload();

        },
        complete: function(XMLHttpRequest, textStatus) {
            //隐藏正在查询图片
            //hideScreen();
            // $("#resultMsg").html("");
        },
        error: function() {
            //错误处理
            alert("服务器超时，请重试！");

        }
    });
}

function ExecAjaxAudit(chkVals, clsNo) {
    $.ajax({
        type: "GET",
        url: "/Admin/StuAudit/AuditTreatment.aspx?cls_no=" + clsNo,
        dataType: "html",
        data: "Ids=" + chkVals + "&Random=" + Math.random(),
        cache: "false",
        beforeSend: function(XMLHttpRequest) {
            //showScreen();
            $("#showMsg").html("<span><img src=\"/images/validate/processing.gif\" />正在处理数据...</span>");
        },
        success: function(msg) {
            //alert(msg);
            $("#showMsg").html("");
            $("#showMsg").html("<div style=\"width:300px;text-align:center;margin:0 auto;\"><img src=\"/images/validate/messages.gif\" />&nbsp;&nbsp;&nbsp;&nbsp;" + msg);
            //window.location.reload();
        },
        complete: function(XMLHttpRequest, textStatus) {
            //隐藏正在查询图片
            //hideScreen();
            // $("#resultMsg").html("");
        },
        error: function() {
            //错误处理
            alert("服务器超时，请重试！");

        }
    });
}


function Winclose() {
    window.close();
}
function Opencontent(url, width, height) {
    var btn1 = document.getElementById("addRecord");
    if (btn1) {
        btn1.onclick = function() {
            window.open(url, '_blank', "toolbar=no,width=" + width + ",height=" + height + ",directories=no,status=no,scrollbars=yes,resize=no,menubar=no,top=" + (screen.height - height) / 2 + ",left=" + (screen.width - width) / 2 + "");
        }
    }
}

function PopFrm(url, width, height) {
    window.open(url, '_blank', "toolbar=no,width=" + width + ",height=" + height + ",directories=no,status=no,scrollbars=yes,resize=no,menubar=no,top=" + (screen.height - height) / 2 + ",left=" + (screen.width - width) / 2 + "");
}

function GoToUrl(url) {
    window.location.href=url;
}

function DeleteToPage(url) {
    var btndel = document.getElementById("BtnDelete");
    if (btndel != null) {
        btndel.onclick = function() {
            getSelectValue(url);
        }
    }
}
// 用正则表达式将前后空格  
// 用空字符串替代。
String.prototype.trim = function() {
    return this.replace(/(^\s*)|(\s*$)/g, "");
}
//检测Email;
function isEmail(s) {
    s = s.trim();
    var p = /^[_\.0-9a-z-]+@([0-9a-z][0-9a-z-]+\.){1,4}[a-z]{2,3}$/i;
    return p.test(s);
}
//检测是否为正整数
function isNum(s) {
    s = s.trim();
    var p = /^[1-9]\d*$/;
    return p.test(s);
}
//验证是否包含特殊字符
function isSpecialCharacters(s) {
    s = s.trim();
    var p = /^[\u4e00-\u9fa5\da-zA-Z\-\_]+$/;
    return p.test(s);
}

function checked(ObjId, mMessage, mPattern) {
    var mObj = document.getElementById(ObjId);
    if (mObj.value.trim().length <= 0) {
        alert(mMessage + '不能为空');
        mObj.focus();
        return false;
    }

    else if (!mPattern.test(mObj.value)) {
        alert('请正确填写' + mMessage);
        mObj.focus();
        return false;
    }
    else {
        return true;
    }

}

function chkSelect(ObjId, SelectVal, msg) {
    var mObj = document.getElementById(ObjId);
    if (mObj.value == SelectVal) {
        alert("请选择" + msg);
        mObj.focus();
        return false;
    }
    else {
        return true;
    }
}

   
	